import "server-only";

// Simple in-memory sliding-window rate limiter (per serverless instance).
// Good enough for a portfolio; for heavy abuse, put a CDN/WAF in front.
type Hit = { count: number; resetAt: number };
const store = new Map<string, Hit>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const hit = store.get(key);
  if (!hit || hit.resetAt < now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }
  hit.count += 1;
  if (hit.count > limit) return { ok: false, remaining: 0 };
  return { ok: true, remaining: limit - hit.count };
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}
