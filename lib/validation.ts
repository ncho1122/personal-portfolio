// Shared input validation + sanitization. No HTML is ever rendered — React escapes by default,
// and we additionally strip control chars and cap lengths here.

export const LIMITS = {
  name: 60,
  email: 254,
  message: 5000,
  comment: 1000,
  avatarBytes: 5 * 1024 * 1024, // 5 MB
};

const AVATAR_MIME = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

export function cleanText(input: unknown, max: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/\u0000/g, "") // strip null bytes
    .replace(/[\u0001-\u0008\u000B\u000C\u000E-\u001F]/g, "") // strip control chars
    .trim()
    .slice(0, max);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return email.length <= LIMITS.email && EMAIL_RE.test(email);
}

export function validateContact(body: any) {
  const name = cleanText(body?.name, LIMITS.name);
  const email = cleanText(body?.email, LIMITS.email).toLowerCase();
  const message = cleanText(body?.message, LIMITS.message);
  // honeypot: if filled, pretend success (bot trap)
  const honeypot = Boolean(body?.website);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name (min 2 characters).";
  if (!isValidEmail(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10) errors.message = "Message must be at least 10 characters.";

  return { ok: !honeypot && Object.keys(errors).length === 0, name, email, message, errors, honeypot };
}

export function validateComment(body: any) {
  const name = cleanText(body?.name, LIMITS.name);
  const comment = cleanText(body?.comment, LIMITS.comment);
  const honeypot = Boolean(body?.website);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name (min 2 characters).";
  if (comment.length < 3) errors.comment = "Comment must be at least 3 characters.";

  return { ok: !honeypot && Object.keys(errors).length === 0, name, comment, errors, honeypot };
}

export function validateAvatar(mime: string, size: number) {
  if (!mime && !size) return { ok: true, error: "" };
  if (!AVATAR_MIME.has(mime)) return { ok: false, error: "Unsupported image type. Use JPG, PNG, WEBP, or GIF." };
  if (size <= 0 || size > LIMITS.avatarBytes) return { ok: false, error: "Image too large. Max 5 MB." };
  return { ok: true, error: "" };
}
