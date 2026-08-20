import type { SyncHealthResponse } from '@aff/contracts';

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  '';

export interface ReachabilityResult {
  isReachable: boolean;
  serverTime?: string;
  error?: string;
}

/**
 * Actively checks whether the authoritative API server is reachable.
 * In UI Preview Mode (empty API_BASE), holds local queue and disables external requests.
 */
export async function checkApiReachability(timeoutMs = 4000): Promise<ReachabilityResult> {
  // UI Preview Mode - No external sync attempts
  if (!API_BASE) {
    return { isReachable: false, error: 'UI Preview Mode — backend sync disabled' };
  }

  // Quick pre-check
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { isReachable: false, error: 'Device is in offline mode' };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${API_BASE}/v1/sync/health`, {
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
