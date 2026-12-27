const MIN_VALID_TIMESTAMP_MS = 1;

/**
 * Convert a session timestamp into a safe millisecond value for display.
 * Unknown, malformed, non-finite, and pre-epoch values are represented as 0.
 */
export function normalizeSessionTimestamp(value: unknown): number {
  const timestamp = typeof value === "number" ? value : Number(value);
  return Number.isFinite(timestamp) && timestamp >= MIN_VALID_TIMESTAMP_MS ? timestamp : 0;
}

/** Format a session age without exposing malformed or clock-skewed values. */
export function formatSessionAge(modifiedAtMs: unknown, nowMs = Date.now()): string {
  const timestamp = normalizeSessionTimestamp(modifiedAtMs);
  if (timestamp === 0) return "unknown";

  const elapsedMs = Math.max(0, nowMs - timestamp);
  const minutes = Math.round(elapsedMs / 60_000);
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.round(minutes / 60);
  if (hours < 48) return `${hours}h`;
  return `${Math.round(hours / 24)}d`;
}

/** Return a safe tooltip value for a session timestamp, or null when unknown. */
export function formatSessionTimestampTitle(modifiedAtMs: unknown): string | null {
  const timestamp = normalizeSessionTimestamp(modifiedAtMs);
  return timestamp === 0 ? null : new Date(timestamp).toLocaleString();
}
