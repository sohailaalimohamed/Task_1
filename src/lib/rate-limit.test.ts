import { afterEach, describe, expect, it, vi } from "vitest";
import { checkRateLimit } from "@/lib/rate-limit";

describe("checkRateLimit", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("allows 120 requests and rejects the next request with a retry delay", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-11T12:00:00.000Z"));
    const ip = `burst-${crypto.randomUUID()}`;

    for (let request = 0; request < 120; request += 1) {
      expect(checkRateLimit(ip).isExceeded).toBe(false);
    }

    expect(checkRateLimit(ip)).toEqual({ isExceeded: true, retryAfterSeconds: 60 });
  });

  it("tracks each client independently", () => {
    vi.useFakeTimers();
    const firstIp = `client-a-${crypto.randomUUID()}`;
    const secondIp = `client-b-${crypto.randomUUID()}`;

    expect(checkRateLimit(firstIp, 1).isExceeded).toBe(false);
    expect(checkRateLimit(firstIp, 1).isExceeded).toBe(true);
    expect(checkRateLimit(secondIp, 1).isExceeded).toBe(false);
  });

  it("uses a sliding window and admits a request when the oldest one expires", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-11T12:00:00.000Z"));
    const ip = `sliding-${crypto.randomUUID()}`;

    expect(checkRateLimit(ip, 2, 60_000).isExceeded).toBe(false);
    vi.advanceTimersByTime(30_000);
    expect(checkRateLimit(ip, 2, 60_000).isExceeded).toBe(false);
    expect(checkRateLimit(ip, 2, 60_000).isExceeded).toBe(true);

    vi.advanceTimersByTime(30_000);
    expect(checkRateLimit(ip, 2, 60_000).isExceeded).toBe(false);
  });
});
