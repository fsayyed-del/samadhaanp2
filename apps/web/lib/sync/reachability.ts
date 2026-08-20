import type { SyncHealthResponse } from '@aff/contracts';

/**
 * Returns the active API base URL if configured by the user.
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
  return '';
}

export interface ReachabilityResult {
  isReachable: boolean;
  serverTime?: string;
  error?: string;
}

/**
 * Actively checks whether the authoritative API server is reachable.
 * First probes the same-origin Next.js serverless route (/v1/sync/health).
 * If a custom remote URL is specified, checks that as well.
 */
export async function checkApiReachability(timeoutMs = 4000): Promise<ReachabilityResult> {
  // Quick offline check
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { isReachable: false, error: 'Device is in offline mode' };
  }

  // 1. Check same-origin serverless route first (universal & guaranteed on Vercel)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    const res = await fetch('/v1/sync/health', {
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
        serverTime: data.serverTime || new Date().toISOString(),
      };
    }
  } catch {
    // Proceed to custom endpoint check if configured
  }

  // 2. If custom external endpoint is configured, test that endpoint
  const apiBase = getApiBaseUrl();
  if (apiBase) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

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
          serverTime: data.serverTime || new Date().toISOString(),
        };
      }

      return {
        isReachable: false,
        error: `API returned status ${res.status}`,
      };
    } catch (err: any) {
      return {
        isReachable: false,
        error: err.name === 'AbortError' ? 'Connection timed out' : 'External API unreachable',
      };
    }
  }

  return {
    isReachable: false,
    error: 'API server unreachable',
  };
}
