import { describe, expect, it } from "vitest";
import {
  formatSessionAge,
  formatSessionTimestampTitle,
  normalizeSessionTimestamp,
} from "../adopt/session-display";

describe("session display timestamp safety", () => {
  const now = Date.UTC(2026, 9, 20, 18, 0, 0);

  it.each([NaN, Infinity, -Infinity, -1, 0, null, undefined, "not-a-time"])(
    "normalizes %p to unknown",
    (value) => {
      expect(normalizeSessionTimestamp(value)).toBe(0);
      expect(formatSessionAge(value, now)).toBe("unknown");
      expect(formatSessionTimestampTitle(value)).toBeNull();
    },
  );

  it("preserves a valid timestamp and clamps future clock skew to now", () => {
    const timestamp = now - 90 * 60_000;

    expect(normalizeSessionTimestamp(timestamp)).toBe(timestamp);
    expect(formatSessionAge(timestamp, now)).toBe("2h");
    expect(formatSessionAge(now + 10_000, now)).toBe("now");
    expect(formatSessionTimestampTitle(timestamp)).toBe(new Date(timestamp).toLocaleString());
  });
});
