# Setup: Contact Form + Guestbook

Both features are fully implemented. They activate automatically once you add
environment variables in **Vercel → Project → Settings → Environment Variables**
(then redeploy). Until then the site stays fully functional and shows honest
"not configured" states — no fake success.

## 1. Database (Supabase — recommended for Vercel)

1. Create a project at https://supabase.com
2. Open **SQL Editor** → paste the contents of `supabase/schema.sql` → Run.
   This creates `comments`, `contact_messages`, RLS policies, and the `avatars` bucket.
3. Go to **Project Settings → API** and copy:
   - `Project URL` → `SUPABASE_URL`
   - `service_role` secret key → `SUPABASE_SERVICE_ROLE_KEY` (server-only, never expose)

> Alternative: any Postgres (Neon / Vercel Postgres). Run `supabase/schema-postgres.sql`
> and set `DATABASE_URL` instead. (Avatars are stored as data URLs in that mode.)

## 2. Email (Resend)

1. Sign up at https://resend.com → **API Keys** → create key → `RESEND_API_KEY`
2. Set `CONTACT_FROM_EMAIL`:
   - Testing: `onboarding@resend.dev` (only delivers to your own account email)
   - Production: verify your domain, then e.g. `Portfolio <hello@yourdomain.com>`

## 3. Environment variables to add in Vercel

| Key | Value |
|---|---|
| `SUPABASE_URL` | https://xxxx.supabase.co |
| `SUPABASE_SERVICE_ROLE_KEY` | service_role key |
| `RESEND_API_KEY` | re_xxxxxxxx |
| `CONTACT_FROM_EMAIL` | onboarding@resend.dev (or verified sender) |

(Or `DATABASE_URL` instead of the two Supabase vars for plain Postgres.)

## Security built in
- Server-side validation + length caps on every field
- Honeypot field (silent bot trap)
- In-memory rate limiting (contact 5/hr, comments 5/10min per IP)
- Avatar: MIME whitelist (jpg/png/webp/gif) + 5 MB cap
- XSS-safe: comments stored as plain text, React escapes on render (verified — no script executes)
- Service role key used only server-side; never sent to the browser
