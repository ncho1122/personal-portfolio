-- Additive security hardening; does not delete or rewrite user data.
-- Apply to Supabase SQL Editor or through the project's migration workflow.

alter table public.comments enable row level security;
revoke all on table public.comments from public, anon, authenticated;
grant select on table public.comments to anon, authenticated;
grant select, insert on table public.comments to service_role;

alter table public.contact_messages enable row level security;
revoke all on table public.contact_messages from public, anon, authenticated;
grant insert on table public.contact_messages to service_role;

-- A small shared fixed-window limiter store. Only the server/service role can access it.
create table if not exists public.public_rate_limits (
  key_hash text primary key check (key_hash ~ '^[a-f0-9]{64}$'),
  window_started_at timestamptz not null,
  hit_count integer not null check (hit_count >= 0)
);
alter table public.public_rate_limits enable row level security;
revoke all on table public.public_rate_limits from anon, authenticated;
revoke all on table public.public_rate_limits from public;
grant select, insert, update, delete on table public.public_rate_limits to service_role;
create index if not exists public_rate_limits_window_idx on public.public_rate_limits (window_started_at);

create or replace function public.consume_public_rate_limit(
  p_key_hash text,
  p_limit integer,
  p_window_seconds integer
) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  allowed boolean;
begin
  if pg_catalog.random() < 0.01 then
    delete from public.public_rate_limits where window_started_at < pg_catalog.clock_timestamp() - interval '1 day';
  end if;
  if p_key_hash !~ '^[a-f0-9]{64}$' or p_limit < 1 or p_window_seconds < 1 then
    raise exception 'invalid rate limit arguments';
  end if;
  insert into public.public_rate_limits(key_hash, window_started_at, hit_count)
  values (p_key_hash, pg_catalog.clock_timestamp(), 1)
  on conflict (key_hash) do update
    set window_started_at = case
          when public.public_rate_limits.window_started_at + pg_catalog.make_interval(secs => p_window_seconds) <= pg_catalog.clock_timestamp()
          then pg_catalog.clock_timestamp() else public.public_rate_limits.window_started_at end,
        hit_count = case
          when public.public_rate_limits.window_started_at + pg_catalog.make_interval(secs => p_window_seconds) <= pg_catalog.clock_timestamp()
          then 1 else public.public_rate_limits.hit_count + 1 end
  returning hit_count <= p_limit into allowed;
  return allowed;
end;
$$;
revoke all on function public.consume_public_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_public_rate_limit(text, integer, integer) to service_role;

-- Keep Storage grants/policies scoped to its existing bucket policy; do not change permissions for unrelated buckets.
drop policy if exists "avatars are publicly readable" on storage.objects;
create policy "avatars are publicly readable"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'avatars' and storage.allow_any_operation(array['object.get_authenticated_info', 'object.get_authenticated']));
