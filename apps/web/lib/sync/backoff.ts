/**
 * Calculate exponential backoff duration in milliseconds with jitter.
 *
 * formula: min(maxMs, baseMs * 2^(retryCount) + jitter)
 */
export function calculateBackoffWithJitter(
  retryCount: number,
  baseMs = 2000,
  maxMs = 60000,
): number {
  const exponential = baseMs * Math.pow(2, Math.min(retryCount, 6));
  // Add 10-30% full jitter
  const jitter = Math.floor(Math.random() * (exponential * 0.3));
  return Math.min(maxMs, exponential + jitter);
}
