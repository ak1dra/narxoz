const buckets = new Map<string, { count: number; resetAt: number }>();

type RateLimitOptions = {
  maxAttempts: number;
  windowMs: number;
};

const DEFAULTS: RateLimitOptions = { maxAttempts: 5, windowMs: 15 * 60 * 1000 };

export function checkRateLimit(
  key: string,
  opts: RateLimitOptions = DEFAULTS
): {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const entry = buckets.get(key);

  if (!entry || now > entry.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + opts.windowMs });
    return { allowed: true, remaining: opts.maxAttempts - 1, retryAfterSeconds: 0 };
  }

  if (entry.count >= opts.maxAttempts) {
    const retryAfterSeconds = Math.ceil((entry.resetAt - now) / 1000);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  entry.count++;
  return {
    allowed: true,
    remaining: opts.maxAttempts - entry.count,
    retryAfterSeconds: 0,
  };
}
