-- =====================================================================
-- دفتر v28: ما يضيع ولا إشي (آمن تشغيله أكثر من مرة)
--   1) نسخة قديمة من كل سجل بينعدّل أو بينحذف، لمدة 90 يوم
--   2) سلة المحذوفات: صاحب الشركة بيرجّع أي إشي انحذف آخر 30 يوم
--   3) حماية من المسح الجماعي: أكثر من 150 حذف بـ 10 دقائق من نفس الحساب بيوقف
--   4) تنظيف يومي للنسخ الأقدم من 90 يوم
-- =====================================================================

create table if not exists public.records_history (
  hid         bigserial primary key,
  company_id  uuid not null references public.companies(id) on delete cascade,
  col         text not null,
  rec_id      text not null,
  op          text not null check (op in ('UPDATE', 'DELETE')),
  data        jsonb not null,
  user_id     uuid,
  at          timestamptz not null default now(),
  restored_at timestamptz
);
create index if not exists records_history_trash_idx on public.records_history(company_id, op, at desc);
create index if not exists records_history_rec_idx   on public.records_history(company_id, col, rec_id, at desc);
create index if not exists records_history_user_idx  on public.records_history(user_id, at desc) where op = 'DELETE';
alter table public.records_history enable row level security;
revoke all on public.records_history from public, anon, authenticated;

-- 1) النسخة القديمة قبل التعديل أو الحذف
create or replace function public._records_hist()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  -- الشركة نفسها عم تنحذف (حذف الحساب): ما بنحفظ إشي
  if not exists (select 1 from public.companies where id = old.company_id) then
    if tg_op = 'DELETE' then return old; end if; return new;
  end if;
  if tg_op = 'UPDATE' and new.data is not distinct from old.data then return new; end if;
  insert into public.records_history(company_id, col, rec_id, op, data, user_id)
    values (old.company_id, old.col, old.id, tg_op, old.data, auth.uid());
  if tg_op = 'DELETE' then return old; end if;
  return new;
end $$;
revoke all on function public._records_hist() from public, anon, authenticated;
drop trigger if exists records_hist_trg on public.records;
create trigger records_hist_trg after update or delete on public.records
  for each row execute function public._records_hist();

-- 3) حماية من المسح الجماعي: بعد كل أمر حذف، إذا نفس الحساب حذف أكثر من 150 سجل بآخر 10 دقائق، الأمر كله بيرجع
drop trigger if exists records_massdel_trg on public.records;
create or replace function public._records_guard()
returns trigger language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if auth.uid() is null then return null; end if;                                    -- شغل السيرفر نفسه
  select count(*) into n from public.records_history
   where user_id = auth.uid() and op = 'DELETE' and at > now() - interval '10 minutes';
  if n > 150 then
    raise exception 'too_many_deletes' using errcode = 'P0001', hint = 'wait 10 minutes';
  end if;
  return null;
end $$;
revoke all on function public._records_guard() from public, anon, authenticated;
create trigger records_massdel_trg after delete on public.records
  for each statement execute function public._records_guard();

-- الحماية القديمة (حد السجلات وسرعة الكتابة والتواريخ): بنتأكد إنها موجودة وشغّالة
drop trigger if exists records_guard_trg on public.records;
create trigger records_guard_trg before insert or update on public.records
  for each row execute function public.records_guard();

-- سجل النشاط القديم (v9) كان بيوقف حذف الحساب: الشركة بتنحذف قبل سجلاتها، فما بنسجّل نشاط لشركة انحذفت
create or replace function public.records_activity()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'DELETE' then
    if exists (select 1 from public.companies where id = old.company_id) then
      insert into public.record_activity(company_id, user_id, col, rec_id, op) values (old.company_id, auth.uid(), old.col, old.id, tg_op);
    end if;
    return old;
  end if;
  insert into public.record_activity(company_id, user_id, col, rec_id, op) values (new.company_id, auth.uid(), new.col, new.id, tg_op);
  return new;
end $$;

-- 2) سلة المحذوفات
create or replace function public.trash_list(p_limit int default 200)
returns json language plpgsql stable security definer set search_path = public, auth as $$
begin
  if not public.can_delete() then raise exception 'no permission'; end if;
  return (select coalesce(json_agg(x order by x.at desc), '[]'::json) from (
    select h.hid, h.col, h.rec_id, h.data, h.at, u.email
      from public.records_history h left join auth.users u on u.id = h.user_id
     where h.company_id = public.my_company() and h.op = 'DELETE' and h.restored_at is null
       and h.at > now() - interval '30 days'
       and not exists (select 1 from public.records r where r.company_id = h.company_id and r.col = h.col and r.id = h.rec_id)
     order by h.at desc limit least(greatest(p_limit, 1), 500)) x);
end $$;

create or replace function public.trash_restore(p_hid bigint)
returns json language plpgsql security definer set search_path = public as $$
declare h public.records_history;
begin
  if not public.can_delete() then raise exception 'no permission'; end if;
  select * into h from public.records_history
   where hid = p_hid and company_id = public.my_company() and op = 'DELETE' and restored_at is null;
  if not found then raise exception 'not found'; end if;
  insert into public.records(company_id, col, id, data) values (h.company_id, h.col, h.rec_id, h.data)
    on conflict (company_id, col, id) do nothing;
  update public.records_history set restored_at = now() where hid = p_hid;
  return json_build_object('col', h.col, 'id', h.rec_id, 'data', h.data);
end $$;
revoke all on function public.trash_list(int)       from public, anon;
revoke all on function public.trash_restore(bigint) from public, anon;
grant execute on function public.trash_list(int)       to authenticated;
grant execute on function public.trash_restore(bigint) to authenticated;

-- 4) تنظيف يومي
create or replace function public.trim_history()
returns int language plpgsql security definer set search_path = public as $$
declare n int;
begin
  delete from public.records_history where at < now() - interval '90 days';
  get diagnostics n = row_count; return n;
end $$;
revoke all on function public.trim_history() from public, anon, authenticated;
do $$ begin
  if exists (select 1 from cron.job where jobname = 'daftar-trim-history') then perform cron.unschedule('daftar-trim-history'); end if;
  perform cron.schedule('daftar-trim-history', '40 2 * * *', 'select public.trim_history()');
end $$;

-- للتأكد
select (select count(*) from pg_trigger where tgname in ('records_hist_trg', 'records_massdel_trg', 'records_guard_trg')) as triggers,
       (select count(*) from cron.job where jobname = 'daftar-trim-history') as cleanup_job;
