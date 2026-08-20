import type { SyncHealthResponse } from '@aff/contracts';

/**
 * Returns the active API base URL.
 * Priority:
 * 1. User-customized URL in localStorage ('aff_api_endpoint')
 * 2. NEXT_PUBLIC_API_BASE_URL / NEXT_PUBLIC_API_URL
 * 3. Default production fallback ('https://tb-engine.allianceindia.org')
 */
export function getApiBaseUrl(): string {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('aff_api_endpoint');
    if (saved && saved.trim()) {
      return saved.trim().replace(/\/+$/, '');
    }
  }
  const envUrl = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL;
  if (envUrl && envUrl.trim()) {
    return envUrl.trim().replace(/\/+$/, '');
  }
  return 'https://tb-engine.allianceindia.org';
}

export interface ReachabilityResult {
  isReachable: boolean;
  serverTime?: string;
  error?: string;
}

/**
 * Actively checks whether the authoritative API server is reachable.
 */
export async function checkApiReachability(timeoutMs = 5000): Promise<ReachabilityResult> {
  const apiBase = getApiBaseUrl();
  if (!apiBase) {
    return { isReachable: false, error: 'No backend API URL configured' };
  }

  // Quick pre-check
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { isReachable: false, error: 'Device is in offline mode' };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${apiBase}/v1/sync/health`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (res.ok) {
      const data = (await res.json()) as SyncHealthResponse;
      return {
        isReachable: true,
        serverTime: data.serverTime,
      };
    }

    return {
      isReachable: false,
      error: `API returned status ${res.status}`,
    };
  } catch (err: any) {
    clearTimeout(timeoutId);
    return {
      isReachable: false,
      error: err.name === 'AbortError' ? 'Connection timed out' : 'API server unreachable',
    };
  }
}
