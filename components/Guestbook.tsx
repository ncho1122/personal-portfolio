"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { VIEWPORT } from "./motion";
import { MessageSquare, Send, Loader2, ImagePlus, X, AlertCircle } from "lucide-react";

type Comment = {
  id: string;
  name: string;
  comment: string;
  avatar_url: string | null;
  created_at: string;
};

function timeAgo(iso: string) {
  const d = new Date(iso).getTime();
  const s = Math.floor((Date.now() - d) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}

function Avatar({ c }: { c: Comment }) {
  const [err, setErr] = useState(false);
  if (c.avatar_url && !err) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={c.avatar_url} alt="" onError={() => setErr(true)} className="h-10 w-10 rounded-full border border-line object-cover" />;
  }
  return (
    <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-sm font-semibold text-white">
      {c.name.charAt(0).toUpperCase()}
    </span>
  );
}

export default function Guestbook() {
  const reduce = useReducedMotion();
  const [comments, setComments] = useState<Comment[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [loadError, setLoadError] = useState("");
  const [avatar, setAvatar] = useState<string>(""); // data URL
  const [avatarName, setAvatarName] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/comments", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setComments([]);
        setTotal(0);
        setLoadError(json.error || "Could not load comments.");
        return;
      }
      setComments(json.comments || []);
      setTotal(json.total || 0);
      setConfigured(json.configured !== false);
      setLoadError("");
    } catch {
      setLoadError("Could not load comments. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!/^image\/(jpeg|png|webp|gif)$/.test(f.type)) {
      setError("Unsupported image. Use JPG, PNG, WEBP, or GIF.");
      return;
    }
    if (f.size > 3 * 1024 * 1024) {
      setError("Image too large. Max 3 MB.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = () => {
      setAvatar(reader.result as string);
      setAvatarName(f.name);
    };
    reader.readAsDataURL(f);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          comment: data.get("comment"),
          website: data.get("website"),
          avatar,
        }),
      });
      const json = await res.json();
      if (json.ok) {
        form.reset();
        setAvatar("");
        setAvatarName("");
        if (fileRef.current) fileRef.current.value = "";
        await load();
      } else {
        setError(json.error || "Failed to post.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const inputBase =
    "w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-8 lg:grid-cols-[1fr_1.1fr]"
    >
      {/* Form */}
      <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
        <h3 className="flex items-center gap-2 text-lg font-semibold">
          <MessageSquare size={18} className="text-blue-600" /> Leave a comment
        </h3>

        <div className="mt-5">
          <label htmlFor="gb-name" className="mb-1.5 block text-xs font-medium text-ink">Name</label>
          <input id="gb-name" name="name" required minLength={2} maxLength={60} className={inputBase} placeholder="Your name" />
        </div>

        <div className="mt-4">
          <label htmlFor="gb-comment" className="mb-1.5 block text-xs font-medium text-ink">Comment</label>
          <textarea id="gb-comment" name="comment" required minLength={3} maxLength={1000} rows={4} className={`${inputBase} resize-y`} placeholder="Say something nice..." />
        </div>

        {/* Avatar upload */}
        <div className="mt-4">
          <span className="mb-1.5 block text-xs font-medium text-ink">Profile photo <span className="text-muted">(optional, max 3 MB)</span></span>
          {avatar ? (
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={avatar} alt="preview" className="h-11 w-11 rounded-full border border-line object-cover" />
              <span className="max-w-[160px] truncate text-xs text-muted">{avatarName}</span>
              <button type="button" onClick={() => { setAvatar(""); setAvatarName(""); if (fileRef.current) fileRef.current.value = ""; }}
                className="ml-auto inline-flex items-center gap-1 text-xs text-muted hover:text-ink"><X size={14} /> Remove</button>
            </div>
          ) : (
            <button type="button" onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-dashed border-line bg-white px-4 py-2.5 text-sm text-muted transition-colors hover:border-blue-400 hover:text-ink">
              <ImagePlus size={16} /> Choose image
            </button>
          )}
          <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={onFile} className="hidden" />
        </div>

        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        {error && (
          <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-red-500"><AlertCircle size={15} /> {error}</p>
        )}

        <button type="submit" disabled={sending}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
          {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          {sending ? "Posting..." : "Post Comment"}
        </button>
      </form>

      {/* List */}
      <div>
        <div className="mb-4 flex items-baseline justify-between">
          <h3 className="text-lg font-semibold">Comments</h3>
          <span className="rounded-full border border-line bg-paper px-3 py-1 font-mono text-xs text-muted">
            {total} total
          </span>
        </div>

        {!configured ? (
          <div className="rounded-xl border border-dashed border-line bg-paper p-8 text-center text-sm text-muted">
            Guestbook is warming up. Please check back soon.
          </div>
        ) : loading ? (
          <div className="flex items-center gap-2 text-sm text-muted"><Loader2 size={16} className="animate-spin" /> Loading comments...</div>
        ) : loadError ? (
          <div role="status" className="rounded-xl border border-dashed border-line bg-paper p-8 text-center text-sm text-muted">
            Guestbook is temporarily unavailable. Please try again later.
          </div>
        ) : comments.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line bg-paper p-8 text-center text-sm text-muted">
            No comments yet — be the first to say hi!
          </div>
        ) : (
          <ul className="flex max-h-[520px] flex-col gap-3 overflow-y-auto pr-1">
            {comments.map((c) => (
              <li key={c.id} className="rounded-xl border border-line bg-white p-4">
                <div className="flex items-center gap-3">
                  <Avatar c={c} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{c.name}</p>
                    <p className="text-xs text-muted">{timeAgo(c.created_at)}</p>
                  </div>
                </div>
                <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-ink/90">{c.comment}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}
