type Bucket = { count: number; expiresAt: number };

/** Small, bounded process-local limiter. Keys are transient and must never be persisted. */
export class InMemoryRateLimiter {
  private readonly buckets = new Map<string, Bucket>();

  constructor(private readonly maxEntries = 4_096) {}

  allow(
    key: string,
    limit: number,
    windowMs: number,
    now = Date.now()
  ): boolean {
    for (const [bucketKey, bucket] of this.buckets) {
      if (bucket.expiresAt <= now) this.buckets.delete(bucketKey);
    }

    let bucket = this.buckets.get(key);
    if (!bucket || bucket.expiresAt <= now) {
      if (bucket) this.buckets.delete(key);
      while (this.buckets.size >= Math.max(1, this.maxEntries)) {
        const oldestKey = this.buckets.keys().next().value;
        if (oldestKey === undefined) break;
        this.buckets.delete(oldestKey);
      }
      bucket = { count: 0, expiresAt: now + windowMs };
    }

    bucket.count += 1;
    // Refresh insertion order to evict the least recently used live key first.
    this.buckets.delete(key);
    this.buckets.set(key, bucket);
    return bucket.count <= limit;
  }
}
