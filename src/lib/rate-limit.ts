type RateLimitEntry = {
  timestamps: number[];
  lastSeenAt: number;
};

const MAX_TRACKED_CLIENTS = 10_000;
const requestsByIp = new Map<string, RateLimitEntry>();

export function checkRateLimit(ip: string, limit = 120, windowMs = 60_000) {
  const now = Date.now();
  const safeLimit = Math.max(1, Math.floor(limit));
  const safeWindowMs = Math.max(1, Math.floor(windowMs));
  const cutoff = now - safeWindowMs;
  const entry = requestsByIp.get(ip) ?? { timestamps: [], lastSeenAt: now };

  entry.timestamps = entry.timestamps.filter((timestamp) => timestamp > cutoff);
  entry.lastSeenAt = now;

  const isExceeded = entry.timestamps.length >= safeLimit;
  if (!isExceeded) entry.timestamps.push(now);

  // Refresh the insertion order so the map can evict the least recently used IP.
  requestsByIp.delete(ip);
  requestsByIp.set(ip, entry);
  if (requestsByIp.size > MAX_TRACKED_CLIENTS) {
    const oldestIp = requestsByIp.keys().next().value;
    if (oldestIp) requestsByIp.delete(oldestIp);
  }

  const nextAllowedAt = entry.timestamps[0] + safeWindowMs;
  const retryAfterSeconds = isExceeded
    ? Math.max(1, Math.ceil((nextAllowedAt - now) / 1000))
    : 0;

  return { isExceeded, retryAfterSeconds };
}
