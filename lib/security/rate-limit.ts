interface RateLimitOptions {
  limit: number;
  windowMs: number;
}

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
}

const buckets = new Map<string, RateLimitBucket>();
const MAX_BUCKETS = 10_000;

function removeExpiredBuckets(now: number) {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) {
      buckets.delete(key);
    }
  }
}

export function rateLimit(
  key: string,
  { limit, windowMs }: RateLimitOptions,
): RateLimitResult {
  const now = Date.now();
  const currentBucket = buckets.get(key);

  if (!currentBucket || currentBucket.resetAt <= now) {
    if (buckets.size >= MAX_BUCKETS) {
      removeExpiredBuckets(now);

      const oldestKey = buckets.keys().next().value;
      if (buckets.size >= MAX_BUCKETS && oldestKey) {
        buckets.delete(oldestKey);
      }
    }

    const resetAt = now + windowMs;
    buckets.set(key, { count: 1, resetAt });

    return { allowed: true, limit, remaining: limit - 1, resetAt };
  }

  currentBucket.count += 1;

  return {
    allowed: currentBucket.count <= limit,
    limit,
    remaining: Math.max(0, limit - currentBucket.count),
    resetAt: currentBucket.resetAt,
  };
}
