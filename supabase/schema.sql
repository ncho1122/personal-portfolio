-- ─────────────────────────────────────────────────────────────
-- Supabase: run in Dashboard → SQL Editor.
-- (For plain Postgres/Neon, run the CREATE TABLE + INDEX parts only.)
-- ─────────────────────────────────────────────────────────────

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 60),
  comment text not null check (char_length(comment) between 3 and 1000),
  avatar_url text,
  created_at timestamptz not null default now()
);
create index if not exists comments_created_at_idx on public.comments (created_at desc);

alter table public.comments enable row level security;
revoke all on table public.comments from public, anon, authenticated;
grant select on table public.comments to anon, authenticated;
grant select, insert on table public.comments to service_role;
drop policy if exists "comments are viewable by everyone" on public.comments;
create policy "comments are viewable by everyone"
  on public.comments for select using (true);
-- Only the server (service role) inserts. No public insert/update/delete policies.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
revoke all on table public.contact_messages from public, anon, authenticated;
grant insert on table public.contact_messages to service_role;
-- No policies => locked down; only service role (server) can access.

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

drop policy if exists "avatars are publicly readable" on storage.objects;
create policy "avatars are publicly readable"
  on storage.objects for select to anon, authenticated using (bucket_id = 'avatars');
