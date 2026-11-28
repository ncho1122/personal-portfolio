-- For plain Postgres (Neon / Vercel Postgres / self-hosted)
create extension if not exists "pgcrypto";
create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 60),
  comment text not null check (char_length(comment) between 3 and 1000),
  avatar_url text,
  created_at timestamptz not null default now()
);
create index if not exists comments_created_at_idx on comments (created_at desc);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);
