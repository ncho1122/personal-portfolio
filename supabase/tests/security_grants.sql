-- Run with `supabase test db` after applying migrations.
begin;
select plan(10);
select ok((select relrowsecurity from pg_class where oid='public.comments'::regclass), 'comments has RLS enabled');
select ok((select relrowsecurity from pg_class where oid='public.contact_messages'::regclass), 'contact_messages has RLS enabled');
select ok(has_table_privilege('anon','public.comments','select'), 'anon can read public comments');
select ok(not has_table_privilege('anon','public.comments','insert,update,delete'), 'anon cannot write comments');
select ok(not has_table_privilege('authenticated','public.comments','insert,update,delete'), 'authenticated cannot write comments');
select ok(not has_table_privilege('anon','public.contact_messages','select,insert,update,delete'), 'anon cannot access contact messages');
select ok(not has_table_privilege('authenticated','public.contact_messages','select,insert,update,delete'), 'authenticated cannot access contact messages');
select ok(not has_table_privilege('anon','public.public_rate_limits','select,insert,update,delete'), 'anon cannot access limiter state');
select ok(not has_table_privilege('authenticated','public.public_rate_limits','select,insert,update,delete'), 'authenticated cannot access limiter state');
select ok(has_function_privilege('service_role','public.consume_public_rate_limit(text,integer,integer)','execute'), 'server role can use atomic shared limiter');
select * from finish();
rollback;
