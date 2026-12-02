export const LIMITS = {
  name: 60,
  email: 254,
  message: 5000,
  comment: 1000,
  // Base64 expands data by ~33%; keep JSON payload below Vercel's 4.5 MB limit.
  avatarBytes: 3 * 1024 * 1024,
  requestBytes: Math.floor(4.4 * 1024 * 1024),
};

const AVATAR_MIME = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

export function cleanText(input: unknown, max: number): string {
  if (typeof input !== "string") return "";
  return input.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function isValidEmail(email: string): boolean {
  return email.length <= LIMITS.email && EMAIL_RE.test(email);
}

function textTooLong(value: unknown, max: number) {
  return typeof value === "string" && value.trim().length > max;
}

export function validateContact(body: unknown) {
  const input = body && typeof body === "object" ? body as Record<string, unknown> : {};
  const name = cleanText(input.name, LIMITS.name);
  const email = cleanText(input.email, LIMITS.email).toLowerCase();
  const message = cleanText(input.message, LIMITS.message);
  const honeypot = Boolean(input.website);
  const errors: Record<string, string> = {};
  if (textTooLong(input.name, LIMITS.name) || name.length < 2) errors.name = "Please enter a name between 2 and 60 characters.";
  if (textTooLong(input.email, LIMITS.email) || !isValidEmail(email)) errors.email = "Please enter a valid email address.";
  if (textTooLong(input.message, LIMITS.message) || message.length < 10) errors.message = "Message must be between 10 and 5000 characters.";
  return { ok: !honeypot && Object.keys(errors).length === 0, name, email, message, errors, honeypot };
}

export function validateComment(body: unknown) {
  const input = body && typeof body === "object" ? body as Record<string, unknown> : {};
  const name = cleanText(input.name, LIMITS.name);
  const comment = cleanText(input.comment, LIMITS.comment);
  const honeypot = Boolean(input.website);
  const errors: Record<string, string> = {};
  if (textTooLong(input.name, LIMITS.name) || name.length < 2) errors.name = "Please enter a name between 2 and 60 characters.";
  if (textTooLong(input.comment, LIMITS.comment) || comment.length < 3) errors.comment = "Comment must be between 3 and 1000 characters.";
  return { ok: !honeypot && Object.keys(errors).length === 0, name, comment, errors, honeypot };
}

function hasSignature(mime: string, bytes: Buffer): boolean {
  if (mime === "image/jpeg") return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (mime === "image/png") return bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  if (mime === "image/gif") return bytes.length >= 6 && ["GIF87a", "GIF89a"].includes(bytes.subarray(0, 6).toString("ascii"));
  if (mime === "image/webp") return bytes.length >= 12 && bytes.subarray(0, 4).toString("ascii") === "RIFF" && bytes.subarray(8, 12).toString("ascii") === "WEBP";
  return false;
}

export function validateAvatar(mime: string, bytes: Buffer) {
  if (!AVATAR_MIME.has(mime)) return { ok: false, error: "Unsupported image type. Use JPG, PNG, WEBP, or GIF." };
  if (!bytes.length || bytes.length > LIMITS.avatarBytes) return { ok: false, error: "Image too large or empty. Maximum size is 3 MB." };
  if (!hasSignature(mime, bytes)) return { ok: false, error: "Image content does not match its declared type." };
  return { ok: true, error: "" };
}

export function decodeAvatarDataUrl(value: unknown) {
  if (typeof value !== "string" || value.length > Math.ceil(LIMITS.avatarBytes * 4 / 3) + 128) {
    return { ok: false as const, error: "Avatar payload is too large or invalid." };
  }
  if (!value) return { ok: true as const, mime: "", bytes: Buffer.alloc(0) };
  const match = /^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/]+={0,2})$/.exec(value);
  if (!match) return { ok: false as const, error: "Invalid image data." };
  const bytes = Buffer.from(match[2], "base64");
  if (bytes.toString("base64") !== match[2]) return { ok: false as const, error: "Invalid image encoding." };
  const result = validateAvatar(match[1], bytes);
  return result.ok ? { ok: true as const, mime: match[1], bytes } : { ok: false as const, error: result.error };
}


export async function readBoundedRequestBody(req: Request, maxBytes: number): Promise<string | null> {
  const reader = req.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  try { return new TextDecoder("utf-8", { fatal: true }).decode(bytes); }
  catch { return null; }
}

export function isAllowedBrowserOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // Non-browser clients; endpoint still validates and rate-limits.
  try {
    const parsed = new URL(origin);
    const allowed = new Set([
      "https://nicholas.biz.id",
      "https://www.nicholas.biz.id",
      "https://personal-portfolio-lemon-rho.vercel.app",
      ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
    ]);
    if (process.env.NODE_ENV !== "production") allowed.add(new URL(req.url).origin);
    return allowed.has(parsed.origin);
  } catch { return false; }
}
