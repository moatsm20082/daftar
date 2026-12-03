-- v14: a public, anonymous company count for the website ("used by N+ companies").
-- Returns only a rounded number (down to the nearest 10). No names, no ids, nothing else.
create or replace function public.public_stats()
returns json
language sql
stable
security definer
set search_path = public
as $$
  select json_build_object('companies', (floor(count(*) / 10.0) * 10)::int) from public.companies;
$$;
revoke all on function public.public_stats() from public;
grant execute on function public.public_stats() to anon, authenticated;
