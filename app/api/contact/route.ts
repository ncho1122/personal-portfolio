import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getDb, isDbConfigured } from "@/lib/db";
import { validateContact } from "@/lib/validation";
import { rateLimit, clientIp } from "@/lib/ratelimit";
import { profile } from "@/data/profile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const ip = clientIp(req);
    const rl = rateLimit(`contact:${ip}`, 5, 60 * 60 * 1000);
    if (!rl.ok) {
      return NextResponse.json({ ok: false, error: "Too many messages. Please try again later." }, { status: 429 });
    }
    const body = await req.json().catch(() => ({}));
    const v = validateContact(body);
    if (v.honeypot) return NextResponse.json({ ok: true });
    if (!v.ok) {
      return NextResponse.json({ ok: false, error: "Please fix the highlighted fields.", fields: v.errors }, { status: 400 });
    }
    const resendKey = process.env.RESEND_API_KEY;
    if (!isDbConfigured() && !resendKey) {
      return NextResponse.json(
        { ok: false, error: `The contact form isn't fully set up yet. Please email me directly at ${profile.email}.` },
        { status: 503 }
      );
    }

    if (isDbConfigured()) {
      try {
        await getDb()!.insertContact({ name: v.name, email: v.email, message: v.message });
      } catch (e) {
        console.error("contact db insert failed:", e);
        return NextResponse.json({ ok: false, error: "Could not save your message right now. Please email me directly." }, { status: 500 });
      }
    }
    if (resendKey) {
      const resend = new Resend(resendKey);
      const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
      const { error: mailErr } = await resend.emails.send({
        from,
        to: [profile.email],
        replyTo: v.email,
        subject: `New portfolio message from ${v.name}`,
        text: `Name: ${v.name}\nEmail: ${v.email}\n\n${v.message}`,
      });
      if (mailErr) console.error("resend failed:", mailErr.message);
    }
    return NextResponse.json({ ok: true, message: "Thanks! Your message has been sent." });
  } catch (e) {
    console.error("contact route error:", e);
    return NextResponse.json({ ok: false, error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
