import { NextResponse } from "next/server";
import { getDb, isDbConfigured } from "@/lib/db";
import { validateComment, validateAvatar, LIMITS } from "@/lib/validation";
import { rateLimit, clientIp } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json({ ok: true, comments: [], total: 0, configured: false });
  }
  try {
    const db = getDb()!;
    const { comments, total } = await db.listComments(50);
    return NextResponse.json({ ok: true, comments, total, configured: true });
  } catch (e) {
    console.error("comments GET error:", e);
    return NextResponse.json({ ok: false, error: "Could not load comments.", comments: [], total: 0 }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    if (!isDbConfigured()) {
      return NextResponse.json({ ok: false, error: "Guestbook is not configured yet." }, { status: 503 });
    }
    const ip = clientIp(req);
    const rl = rateLimit(`comment:${ip}`, 5, 10 * 60 * 1000);
    if (!rl.ok) {
      return NextResponse.json({ ok: false, error: "You're commenting too fast. Please wait a few minutes." }, { status: 429 });
    }
    const raw = await req.text();
    if (raw.length > LIMITS.avatarBytes + 20000) {
      return NextResponse.json({ ok: false, error: "Request too large (avatar max 5 MB)." }, { status: 413 });
    }
    const body = JSON.parse(raw || "{}");
    const v = validateComment(body);
    if (v.honeypot) return NextResponse.json({ ok: true });
    if (!v.ok) {
      return NextResponse.json({ ok: false, error: "Please fix the highlighted fields.", fields: v.errors }, { status: 400 });
    }
    const db = getDb()!;
    let avatarUrl: string | null = null;
    const avatar = typeof body.avatar === "string" ? body.avatar : "";
    if (avatar.startsWith("data:")) {
      const m = avatar.match(/^data:([^;]+);base64,(.+)$/);
      if (!m) return NextResponse.json({ ok: false, error: "Invalid image data." }, { status: 400 });
      const mime = m[1];
      const bytes = Buffer.from(m[2], "base64");
      const av = validateAvatar(mime, bytes.length);
      if (!av.ok) return NextResponse.json({ ok: false, error: av.error }, { status: 400 });
      avatarUrl = await db.uploadAvatar(bytes, mime);
    }
    const comment = await db.insertComment({ name: v.name, comment: v.comment, avatarUrl });
    return NextResponse.json({ ok: true, comment });
  } catch (e) {
    console.error("comments POST error:", e);
    return NextResponse.json({ ok: false, error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
