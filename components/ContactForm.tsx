"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { VIEWPORT } from "./motion";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [fields, setFields] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");
    setFields({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          website: data.get("website"), // honeypot
        }),
      });
      const json = await res.json();
      if (json.ok) {
        setStatus("success");
        setMessage(json.message || "Message sent!");
        form.reset();
      } else {
        setStatus("error");
        setMessage(json.error || "Failed to send.");
        setFields(json.fields || {});
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  const inputBase =
    "w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-line bg-paper p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-xs font-medium text-ink">Name</label>
          <input id="cf-name" name="name" required minLength={2} maxLength={60}
            className={`${inputBase} ${fields.name ? "border-red-400" : "border-line"}`}
            placeholder="Your name" autoComplete="name" />
          {fields.name && <p className="mt-1 text-xs text-red-500">{fields.name}</p>}
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-xs font-medium text-ink">Email</label>
          <input id="cf-email" name="email" type="email" required maxLength={254}
            className={`${inputBase} ${fields.email ? "border-red-400" : "border-line"}`}
            placeholder="you@example.com" autoComplete="email" />
          {fields.email && <p className="mt-1 text-xs text-red-500">{fields.email}</p>}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="cf-message" className="mb-1.5 block text-xs font-medium text-ink">Message</label>
        <textarea id="cf-message" name="message" required minLength={10} maxLength={5000} rows={5}
          className={`${inputBase} resize-y ${fields.message ? "border-red-400" : "border-line"}`}
          placeholder="Tell me about your idea..." />
        {fields.message && <p className="mt-1 text-xs text-red-500">{fields.message}</p>}
      </div>

      {/* honeypot — hidden from users */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="mt-5 flex items-center gap-4">
        <button type="submit" disabled={status === "sending"}
          className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
          {status === "sending" ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        {status === "success" && (
          <span className="inline-flex items-center gap-1.5 text-sm text-emerald-600">
            <CheckCircle2 size={16} /> {message}
          </span>
        )}
        {status === "error" && (
          <span className="inline-flex items-center gap-1.5 text-sm text-red-500">
            <AlertCircle size={16} /> {message}
          </span>
        )}
      </div>
    </motion.form>
  );
}
