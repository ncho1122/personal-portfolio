import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { validateComment, decodeAvatarDataUrl, LIMITS, readBoundedRequestBody, isAllowedBrowserOrigin } from "@/lib/validation";
import { rateLimit, clientIp } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const db = getDb();
  if (!db) return NextResponse.json({ ok: true, comments: [], total: 0, configured: false }, { headers: { "Cache-Control": "no-store" } });
  try {
    const rl = await rateLimit(`comments-read:${clientIp(req)}`, 60, 60 * 1000);
    if (rl.unavailable) return NextResponse.json({ ok: false, error: "Service is temporarily unavailable." }, { status: 503, headers: { "Cache-Control": "no-store" } });
    if (!rl.ok) return NextResponse.json({ ok: false, error: "Please wait before refreshing comments." }, { status: 429, headers: { "Cache-Control": "no-store" } });
    const { comments, total } = await db.listComments(50);
    return NextResponse.json({ ok: true, comments, total, configured: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("comments GET failed");
    return NextResponse.json({ ok: false, error: "Could not load comments.", comments: [], total: 0 }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
}

export async function POST(req: Request) {
  try {
    if (!isAllowedBrowserOrigin(req)) return NextResponse.json({ ok: false, error: "Origin not allowed." }, { status: 403 });
    const length = Number(req.headers.get("content-length") || 0);
    if (length > LIMITS.requestBytes) return NextResponse.json({ ok: false, error: "Request too large; avatar limit is 3 MB." }, { status: 413 });
    if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return NextResponse.json({ ok: false, error: "Expected JSON request." }, { status: 415 });
    const raw = await readBoundedRequestBody(req, LIMITS.requestBytes);
    if (raw === null) return NextResponse.json({ ok: false, error: "Request too large or invalid encoding; avatar limit is 3 MB." }, { status: 413 });
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 }); }
    const v = validateComment(body);
    if (v.honeypot) return NextResponse.json({ ok: true });
    if (!v.ok) return NextResponse.json({ ok: false, error: "Please fix the highlighted fields.", fields: v.errors }, { status: 400 });

    const rl = await rateLimit(`comment:${clientIp(req)}`, 5, 10 * 60 * 1000);
    if (rl.unavailable) return NextResponse.json({ ok: false, error: "Service is temporarily unavailable." }, { status: 503 });
    if (!rl.ok) return NextResponse.json({ ok: false, error: "You're commenting too fast. Please wait a few minutes." }, { status: 429 });
    const input = body as Record<string, unknown>;
    const decoded = decodeAvatarDataUrl(input.avatar || "");
    if (!decoded.ok) return NextResponse.json({ ok: false, error: decoded.error }, { status: 400 });
    const db = getDb();
    if (!db) return NextResponse.json({ ok: false, error: "Guestbook is not configured yet." }, { status: 503 });
    const avatarUrl = decoded.bytes.length ? await db.uploadAvatar(decoded.bytes, decoded.mime) : null;
    const comment = await db.insertComment({ name: v.name, comment: v.comment, avatarUrl });
    return NextResponse.json({ ok: true, comment }, { status: 201 });
  } catch {
    console.error("comments POST failed");
    return NextResponse.json({ ok: false, error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
