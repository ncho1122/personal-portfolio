# Setup: Contact Form + Guestbook

Both features are fully implemented. They activate automatically once you add
environment variables in **Vercel → Project → Settings → Environment Variables**
(then redeploy). Until then the site stays fully functional and shows honest
"not configured" states — no fake success.

## 1. Database (Supabase — recommended for Vercel)

1. Create a project at https://supabase.com
2. Open **SQL Editor** → paste `supabase/schema.sql` → Run (initial tables).
3. Run `supabase/migrations/202612020001_security_hardening.sql` (restricts grants and installs shared persistent rate-limit RPC/state). This is additive; it does not delete existing records.
   It also creates `comments`, `contact_messages`, RLS policies, and the `avatars` bucket.
4. Go to **Project Settings → API** and copy:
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

## Security setup and verification
- Run `supabase/migrations/202612020001_security_hardening.sql` in Supabase SQL Editor after the initial schema. It is additive and preserves existing comments/messages. It revokes public write grants, restricts comments to reads, secures contact/rate-limit tables, and creates shared rate-limit RPC state. Production write endpoints fail closed (503) if shared rate limiting is unavailable.
- Deploy/redeploy after setting environment variables. Keep `SUPABASE_SERVICE_ROLE_KEY` and `RESEND_API_KEY` server-only; never use `NEXT_PUBLIC_` prefixes.
- Server-side field validation, strict JSON/content-type checks, request-size caps, and honeypot are enabled.
- Avatar uploads are capped at 3 MB (JSON body cap 4.4 MiB remains under Vercel's 4.5 MB function cap), allowlisted and checked against file signatures; files use server-generated names.
- Comments remain plain text; React escapes text at render time.
- Shared rate limiting uses the SQL function when the migration has been applied; if unavailable, a per-instance fallback is used and is not a durable serverless limit.
- Contact success is returned only after Resend reports successful acceptance. DB archival failure is logged without changing a successful delivery response.
- No POST testing is performed against production.
