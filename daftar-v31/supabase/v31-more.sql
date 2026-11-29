-- =====================================================================
-- دفتر v31 (آمن تشغيله أكثر من مرة)
--   1) رابط الفاتورة للزبون: بيفتحها بدون حساب (بس الفاتورة نفسها، ولا إشي غيرها)
--   2) العامل بيسجّل دوامه من تلفونه برابط خاص فيه (الوقت من السيرفر، والموقع إذا سمح)
--   3) دعوة المحاسب: الكود بيحدد الصلاحية (محاسب أو مشاهد بس)
--   4) الأصول الثابتة (سجل جديد) وضريبة المبيعات الخاصة بجو فوترة
-- =====================================================================

-- 4) الأصول
alter table public.records drop constraint if exists records_col_check;
alter table public.records add constraint records_col_check
  check (col in ('units','staff','attendance','payments','expenses','income','shifts',
                 'parties','items','invoices','vouchers','cheques',
                 'stores','stockmoves','journals','accounts','leaves','recurring','appointments','assets'));

-- 1) رابط الفاتورة
-- كل رابط لفاتورة وحدة بس (ما حدا بيقدر ينسخ رابط غيره على فاتورته)
drop index if exists public.records_inv_share_idx;
create unique index if not exists records_inv_share_uq on public.records ((data->>'share')) where col = 'invoices' and data ? 'share';
create or replace function public.public_invoice(p_token text)
returns json language plpgsql stable security definer set search_path = public as $$
declare r public.records; c public.companies; p jsonb; paid numeric; qr text;
begin
  if p_token is null or p_token !~ '^[A-Za-z0-9_-]{22,64}$' then return null; end if;
  select * into r from public.records where col = 'invoices' and data ? 'share' and data->>'share' = p_token limit 1;
  if not found or coalesce((r.data->>'void')::boolean, false) then return null; end if;
  select * into c from public.companies where id = r.company_id;
  select data into p from public.records where company_id = r.company_id and col = 'parties' and id = r.data->>'partyId';
  select coalesce(sum(case when jsonb_typeof(v.data->'amount') = 'number' then (v.data->>'amount')::numeric
                           when v.data->>'amount' ~ '^-?[0-9]+(\.[0-9]+)?$' then (v.data->>'amount')::numeric else 0 end), 0) into paid from public.records v
   where v.company_id = r.company_id and v.col = 'vouchers' and v.data->>'invoiceId' = r.id and not coalesce((v.data->>'void')::boolean, false);
  if to_regclass('public.einv_docs') is not null then
    execute 'select qr from public.einv_docs where company_id = $1 and invoice_id = $2 and status = ''ok''' into qr using r.company_id, r.id;
  end if;
  return json_build_object(
    'co', json_build_object('name', c.name, 'phone', c.phone, 'taxNo', c.settings->>'taxNo', 'address', c.settings->>'address',
                            'lang', c.settings->>'lang', 'currency', c.settings->>'currency'),
    'inv', json_build_object('no', r.data->>'no', 'type', r.data->>'type', 'date', r.data->>'date', 'dueDate', r.data->>'dueDate',
                             'lines', r.data->'lines', 'discount', r.data->'discount', 'incTax', r.data->'incTax', 'notes', r.data->>'notes'),
    'party', case when p is null then null else json_build_object('name', p->>'name') end,
    'paid', paid,
    'einv', case when r.data->'einv'->>'status' = 'ok' then json_build_object('uuid', r.data->'einv'->>'uuid', 'icv', r.data->'einv'->>'icv', 'qr', coalesce(qr, r.data->'einv'->>'qr')) else null end);
end $$;
revoke all on function public.public_invoice(text) from public;
grant execute on function public.public_invoice(text) to anon, authenticated;

-- 2) دوام العامل من تلفونه
drop index if exists public.records_staff_punch_idx;
create unique index if not exists records_staff_punch_uq on public.records ((data->>'punch')) where col = 'staff' and data ? 'punch';
create or replace function public._punch_staff(p_token text)
returns public.records language sql stable security definer set search_path = public as $$
  select * from public.records
   where col = 'staff' and data ? 'punch' and data->>'punch' = p_token and p_token ~ '^[A-Za-z0-9_-]{22,64}$'
     and coalesce((data->>'active')::boolean, true)
   limit 1
$$;
-- ساعة الشركة: الخليج (+4) أو الأردن وغيرها (+3)
create or replace function public._co_now(p_company uuid)
returns timestamp language sql stable security definer set search_path = public as $$
  select now() at time zone (case when (select settings->>'currency' from public.companies where id = p_company) in ('AED', 'OMR') then 'Asia/Dubai' else 'Asia/Amman' end)
$$;
create or replace function public.staff_punch_info(p_token text)
returns json language plpgsql stable security definer set search_path = public as $$
declare s public.records; d date; a jsonb;
begin
  s := public._punch_staff(p_token); if s.id is null then return null; end if;
  d := public._co_now(s.company_id)::date;
  select data into a from public.records where company_id = s.company_id and col = 'attendance' and id = d::text || '_' || s.id;
  return json_build_object('co', (select name from public.companies where id = s.company_id), 'name', s.data->>'name', 'date', d,
    'in', a->>'in', 'out', a->>'out', 'status', a->>'status');
end $$;
create or replace function public.staff_punch(p_token text, p_kind text, p_lat double precision default null, p_lng double precision default null, p_acc double precision default null)
returns json language plpgsql security definer set search_path = public as $$
declare s public.records; ts timestamp; d date; hm text; rid text; a jsonb; loc jsonb := null;
begin
  if p_kind not in ('in', 'out') then raise exception 'bad kind'; end if;
  s := public._punch_staff(p_token); if s.id is null then raise exception 'bad link'; end if;
  ts := public._co_now(s.company_id); d := ts::date; hm := to_char(ts, 'HH24:MI');
  if p_lat between -90 and 90 and p_lng between -180 and 180 then
    loc := jsonb_build_object('lat', round(p_lat::numeric, 6), 'lng', round(p_lng::numeric, 6), 'acc', round(coalesce(p_acc, 0)::numeric), 'at', hm);
  end if;
  rid := d::text || '_' || s.id;
  select data into a from public.records where company_id = s.company_id and col = 'attendance' and id = rid;
  if a is null then
    if p_kind = 'out' then raise exception 'no check-in'; end if;
    insert into public.records(company_id, col, id, data) values (s.company_id, 'attendance', rid,
      jsonb_build_object('staffId', s.id, 'date', d, 'unitId', s.data->>'unitId', 'status', 'present', 'in', hm, 'out', '',
                         'self', true, 'locIn', loc, 'updatedAt', (extract(epoch from now()) * 1000)::bigint));
  elsif a->>'status' is distinct from 'present' then
    -- صاحب الشغل سجّله غايب أو إجازة: التلفون ما بيغيّر قراره
    raise exception 'day_marked';
  elsif p_kind = 'in' then
    if coalesce(a->>'in', '') <> '' then return json_build_object('ok', true, 'in', a->>'in', 'out', a->>'out', 'already', true); end if;
    update public.records set data = data || jsonb_build_object('in', hm, 'self', true, 'locIn', loc)
     where company_id = s.company_id and col = 'attendance' and id = rid;
  else
    -- «روّحت» مرة وحدة باليوم، وما بيتغيّر بعدها (ما في تطويل للإضافي)
    if coalesce(a->>'out', '') <> '' then return json_build_object('ok', true, 'in', a->>'in', 'out', a->>'out', 'already', true); end if;
    if coalesce(a->>'in', '') <> '' and hm < a->>'in' then raise exception 'bad time'; end if;
    update public.records set data = data || jsonb_build_object('out', hm, 'self', true, 'locOut', loc)
     where company_id = s.company_id and col = 'attendance' and id = rid;
  end if;
  select data into a from public.records where company_id = s.company_id and col = 'attendance' and id = rid;
  return json_build_object('ok', true, 'in', a->>'in', 'out', a->>'out');
end $$;
revoke all on function public._punch_staff(text) from public, anon, authenticated;
revoke all on function public._co_now(uuid) from public, anon, authenticated;
revoke all on function public.staff_punch_info(text) from public;
revoke all on function public.staff_punch(text, text, double precision, double precision, double precision) from public;
grant execute on function public.staff_punch_info(text) to anon, authenticated;
grant execute on function public.staff_punch(text, text, double precision, double precision, double precision) to anon, authenticated;

-- 3) دعوة بصلاحية محددة
alter table public.company_invites add column if not exists role text not null default 'member';
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'company_invites_role_check') then
    alter table public.company_invites add constraint company_invites_role_check check (role in ('member', 'accountant', 'viewer'));
  end if;
end $$;
create or replace function public.create_invite_role(p_role text)
returns json language plpgsql security definer set search_path = public as $$
declare j json;
begin
  if p_role not in ('accountant', 'viewer') then raise exception 'bad role'; end if;
  j := public.create_invite();
  update public.company_invites set role = p_role where code = j->>'code' and company_id = public.my_company();
  return (j::jsonb || jsonb_build_object('role', p_role))::json;
end $$;
revoke all on function public.create_invite_role(text) from public, anon;
grant execute on function public.create_invite_role(text) to authenticated;
-- لما حدا ينضم بالكود (العداد بيزيد)، بياخذ الصلاحية اللي بالكود
create or replace function public._invite_role_trg()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.uses = old.uses + 1 and new.role in ('accountant', 'viewer') and auth.uid() is not null then
    update public.members set role = new.role where user_id = auth.uid() and company_id = new.company_id and role = 'member';
  end if;
  return new;
end $$;
revoke all on function public._invite_role_trg() from public, anon, authenticated;
drop trigger if exists company_invites_role_trg on public.company_invites;
create trigger company_invites_role_trg after update of uses on public.company_invites
  for each row execute function public._invite_role_trg();

-- 4) ضريبة المبيعات الخاصة بجو فوترة
do $$ begin
  if to_regclass('public.einv_cfg') is not null then
    alter table public.einv_cfg drop constraint if exists einv_cfg_reg_check;
    alter table public.einv_cfg add constraint einv_cfg_reg_check check (reg in ('income', 'sales', 'special'));
  end if;
end $$;

-- للتأكد
select (select count(*) from pg_proc where proname in ('public_invoice', 'staff_punch', 'staff_punch_info', 'create_invite_role')) as functions,
       (select count(*) from pg_trigger where tgname = 'company_invites_role_trg') as invite_trigger;
