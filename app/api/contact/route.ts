import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getDb } from "@/lib/db";
import { validateContact, LIMITS, readBoundedRequestBody, isAllowedBrowserOrigin } from "@/lib/validation";
import { rateLimit, clientIp } from "@/lib/ratelimit";
import { profile } from "@/data/profile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    if (!isAllowedBrowserOrigin(req)) return NextResponse.json({ ok: false, error: "Origin not allowed." }, { status: 403 });
    const length = Number(req.headers.get("content-length") || 0);
    if (length > 16_384) return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
    if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
      return NextResponse.json({ ok: false, error: "Expected JSON request." }, { status: 415 });
    }
    const raw = await readBoundedRequestBody(req, 16_384);
    if (raw === null) return NextResponse.json({ ok: false, error: "Request too large or invalid encoding." }, { status: 413 });
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 }); }
    const v = validateContact(body);
    if (v.honeypot) return NextResponse.json({ ok: true });
    if (!v.ok) return NextResponse.json({ ok: false, error: "Please fix the highlighted fields.", fields: v.errors }, { status: 400 });

    const key = process.env.RESEND_API_KEY;
    if (!key) return NextResponse.json({ ok: false, error: "Contact email is temporarily unavailable. Please email me directly." }, { status: 503 });
    const rl = await rateLimit(`contact:${clientIp(req)}`, 5, 60 * 60 * 1000);
    if (rl.unavailable) return NextResponse.json({ ok: false, error: "Service is temporarily unavailable." }, { status: 503 });
    if (!rl.ok) return NextResponse.json({ ok: false, error: "Too many messages. Please try again later." }, { status: 429 });

    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [profile.email], replyTo: v.email,
      subject: `New portfolio message from ${v.name}`,
      text: `Name: ${v.name}\nEmail: ${v.email}\n\n${v.message}`,
    });
    if (error) {
      console.error("contact email send failed");
      return NextResponse.json({ ok: false, error: "Could not send your message right now. Please try again later." }, { status: 502 });
    }
    const db = getDb();
    if (db) {
      try { await db.insertContact({ name: v.name, email: v.email, message: v.message }); }
      catch { console.error("contact archive insert failed"); }
    }
    return NextResponse.json({ ok: true, message: "Thanks! Your message has been sent." });
  } catch {
    console.error("contact route failed");
    return NextResponse.json({ ok: false, error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
