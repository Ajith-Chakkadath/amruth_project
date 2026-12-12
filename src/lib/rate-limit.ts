type RateLimitState = {
  count: number;
  resetAt: number;
};

const contactLimits = new Map<string, RateLimitState>();
const loginFailures = new Map<string, RateLimitState>();

function consume(
  store: Map<string, RateLimitState>,
  key: string,
  limit: number,
  windowMs: number,
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const current = store.get(key);
  const state = !current || current.resetAt <= now ? { count: 0, resetAt: now + windowMs } : current;

  state.count += 1;
  store.set(key, state);

  return {
    allowed: state.count <= limit,
    retryAfterSeconds: Math.max(1, Math.ceil((state.resetAt - now) / 1000)),
  };
}

function prune(store: Map<string, RateLimitState>) {
  const now = Date.now();
  for (const [key, state] of store) {
    if (state.resetAt <= now) store.delete(key);
  }
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function checkContactRateLimit(ip: string, email?: string) {
  prune(contactLimits);
  const ipResult = consume(contactLimits, `ip:${ip}`, 5, 10 * 60 * 1000);
  if (!ipResult.allowed) return ipResult;
  if (email) {
    const emailResult = consume(contactLimits, `email:${email.toLowerCase()}`, 3, 10 * 60 * 1000);
    if (!emailResult.allowed) return emailResult;
  }
  return ipResult;
}

export function checkLoginLockout(key: string) {
  prune(loginFailures);
  const state = loginFailures.get(key);
  if (!state || state.resetAt <= Date.now()) {
    return { locked: false, retryAfterSeconds: 0, delayMs: 0 };
  }
  return {
    locked: state.count >= 5,
    retryAfterSeconds: Math.max(1, Math.ceil((state.resetAt - Date.now()) / 1000)),
    delayMs: Math.min(2000, 250 * 2 ** Math.max(0, state.count - 1)),
  };
}

export function recordLoginFailure(key: string) {
  prune(loginFailures);
  return consume(loginFailures, key, 5, 15 * 60 * 1000);
}

export function clearLoginFailures(key: string) {
  loginFailures.delete(key);
}
