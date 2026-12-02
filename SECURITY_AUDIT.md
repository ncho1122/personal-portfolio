# Contact Form & Guestbook Security Audit

Audit date: 2026-12-02. Scope: repository source/configuration, Vercel variable names only, and non-mutating production GET/HEAD checks. No production POST, email, comment, database mutation, or DNS action was performed.

## Findings and changes

- **High — false contact success on Resend failure:** fixed. API now returns an error unless Resend accepts the send request; errors are generic in response and logs omit provider details.
- **High — client forwarding header trust / ephemeral limiter:** fixed in code path. Vercel-owned forwarding IP is selected and validated, identifiers are SHA-256 hashed. A shared atomic Postgres/Supabase limiter RPC and private state table are defined in migration. Until that migration is applied, production rate-limited API operations fail closed with 503 rather than silently relying on per-instance limits. Local environments may use the per-process fallback.
- **High — database grants not explicit:** fixed in schema and additive migration. Comments are read-only for public roles; contact and limiter tables are inaccessible to public roles; service-role rights are scoped. Actual live DB grants/policies cannot be certified until migration is applied and SQL policy tests run.
- **Medium — avatar MIME spoofing and body size mismatch:** fixed. Server checks signature bytes and canonical Base64, limits image to 3 MiB and JSON body to 4.4 MiB to remain below Vercel's 4.5 MB default function request limit.
- **Medium — API input and CSRF boundary:** fixed. Strict JSON content type, streaming size cap, malformed JSON response, field length rejection, and allowlisted Origin for browser POSTs.
- **Medium — dependency advisories:** updated Next.js to 15.5.29, Supabase JS to 2.100.0 (Node >=20), PostCSS to 8.5.26 override; `npm audit` reports zero vulnerabilities.
- **Low — response headers:** added `nosniff`, frame denial, referrer policy, and restrictive permissions policy.

## Operational caveats

1. Apply `supabase/migrations/202612020001_security_hardening.sql` to the Supabase project before relying on shared rate limiting. This migration is additive and does not delete existing user data.
2. Run `supabase test db` after migration. The tests are supplied in `supabase/tests/security_grants.sql`; no Supabase credentials/CLI are available in this audit environment to run against the live project.
3. Confirm active API routes still run via Vercel production probes. No real email/comment submission was performed.
4. No admin/moderation endpoint exists in the inspected repository. Public users cannot call an admin operation because no such operation is exposed; moderation remains an operational/manual database task.
