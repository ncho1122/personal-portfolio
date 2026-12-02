import "server-only";
import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { getDb } from "@/lib/db";

type Hit = { count: number; resetAt: number };
const store = new Map<string, Hit>();

export function clientIp(req: Request): string {
  // Vercel overwrites its forwarding headers at the edge. Don't trust arbitrary XFF chains elsewhere.
  const candidate = process.env.VERCEL === "1"
    ? (req.headers.get("x-vercel-forwarded-for") || req.headers.get("x-forwarded-for") || "").trim()
    : "local";
  return isIP(candidate) ? candidate : "unknown";
}

export async function rateLimit(key: string, limit: number, windowMs: number) {
  const db = getDb();
  if (db) {
    if (db.consumeRateLimit) {
      const digest = createHash("sha256").update(key).digest("hex");
      try {
        return { ok: await db.consumeRateLimit(digest, limit, Math.ceil(windowMs / 1000)), shared: true, unavailable: false };
      } catch {
        console.error("shared rate limit unavailable");
      }
    }
    // With a production database configured, fail closed until the shared limiter migration exists.
    if (process.env.VERCEL === "1") return { ok: false, shared: false, unavailable: true };
  }
  const now = Date.now();
  const hit = store.get(key);
  if (!hit || hit.resetAt <= now) {
    if (store.size >= 10_000) {
      for (const [storedKey, value] of store) {
        if (value.resetAt <= now) store.delete(storedKey);
        if (store.size < 8_000) break;
      }
    }
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, shared: false, unavailable: false };
  }
  if (hit.count >= limit) return { ok: false, shared: false, unavailable: false };
  hit.count++;
  return { ok: true, shared: false, unavailable: false };
}
