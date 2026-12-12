type RateLimitEntry = { count: number; resetAt: number };

const STORE_KEY = Symbol.for("cryptonexis.rate-limit.store");
type RateLimitGlobal = typeof globalThis & {
  [STORE_KEY]?: Map<string, RateLimitEntry>;
};

const store = ((globalThis as RateLimitGlobal)[STORE_KEY] ??= new Map());

export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function isRateLimited(key: string, limit: number): boolean {
  const entry = store.get(key);
  if (!entry || entry.resetAt <= Date.now()) {
    if (entry) store.delete(key);
    return false;
  }
  return entry.count >= limit;
}

export function recordRateLimitAttempt(key: string, windowMs: number): void {
  const now = Date.now();
  const entry = store.get(key);
  if (!entry || entry.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }
  entry.count += 1;
}

export function clearRateLimit(key: string): void {
  store.delete(key);
}
