-- v37: the website shows the exact number of companies (it used to round down to tens).
create or replace function public.public_stats()
returns json
language sql
stable
security definer
set search_path = public
as $$
  select json_build_object('companies', count(*)::int) from public.companies;
$$;
revoke all on function public.public_stats() from public;
grant execute on function public.public_stats() to anon, authenticated;
