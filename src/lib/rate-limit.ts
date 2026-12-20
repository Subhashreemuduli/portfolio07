type RateLimitEntry = {
  timestamps: number[];
};

const hits = new Map<string, RateLimitEntry>();

export function isRateLimited(
  key: string,
  limit: number,
  windowMs: number,
) {
  const now = Date.now();
  const entry = hits.get(key) ?? { timestamps: [] };
  const recent = entry.timestamps.filter((timestamp) => now - timestamp < windowMs);

  if (recent.length >= limit) {
    hits.set(key, { timestamps: recent });
    return true;
  }

  recent.push(now);
  hits.set(key, { timestamps: recent });
  return false;
}
