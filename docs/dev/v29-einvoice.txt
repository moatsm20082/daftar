-- =====================================================================
-- دفتر v29: الربط مع نظام الفوترة الوطني الأردني (جو فوترة) (آمن تشغيله أكثر من مرة)
--   - إعدادات الربط لكل شركة (المفاتيح مشفّرة، ما حدا بيقرأها غير السيرفر)
--   - سجل لكل فاتورة انبعتت، وعدّاد الفواتير (ICV) بالترتيب وبدون تكرار
--   - الفاتورة اللي انبعتت (أو عم تنبعت) للضريبة ما بتنحذف ولا بتتعدّل (التصليح بإشعار دائن)
-- =====================================================================

-- 0) إذا انشغّلت نسخة قديمة من v28 شالت الحماية القديمة بالغلط: رجّعها
drop trigger if exists records_guard_trg on public.records;
create trigger records_guard_trg before insert or update on public.records
  for each row execute function public.records_guard();
do $$ begin
  if exists (select 1 from pg_proc where proname = '_records_guard') then
    drop trigger if exists records_massdel_trg on public.records;
    create trigger records_massdel_trg after delete on public.records
      for each statement execute function public._records_guard();
  end if;
end $$;

create table if not exists public.einv_cfg (
  company_id  uuid primary key references public.companies(id) on delete cascade,
  tin         text not null check (tin ~ '^[0-9]{3,20}$'),
  seller_name text not null check (char_length(seller_name) between 2 and 200),
  reg         text not null check (reg in ('income', 'sales')),
  seq         text not null check (seq ~ '^[0-9]{1,20}$'),
  client_enc  text not null default '',
  secret_enc  text not null default '',
  client_hint text not null default '',
  counter     bigint not null default 0,
  updated_at  timestamptz not null default now()
);
alter table public.einv_cfg enable row level security;
revoke all on public.einv_cfg from public, anon, authenticated;

create table if not exists public.einv_docs (
  id          bigserial primary key,
  company_id  uuid not null references public.companies(id) on delete cascade,
  invoice_id  text not null,
  kind        text not null check (kind in ('invoice', 'credit')),
  inv_no      text not null,
  uuid        uuid not null,
  icv         bigint not null,
  status      text not null default 'pending' check (status in ('pending', 'ok', 'rejected')),
  qr          text,
  message     text,
  total       numeric,
  created_at  timestamptz not null default now(),
  sent_at     timestamptz,
  unique (company_id, invoice_id),
  unique (company_id, icv)
);
alter table public.einv_docs add column if not exists xml text;
alter table public.einv_cfg alter column client_enc set default '';
alter table public.einv_cfg alter column secret_enc set default '';
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'einv_docs_company_id_icv_key') then
    alter table public.einv_docs add constraint einv_docs_company_id_icv_key unique (company_id, icv);
  end if;
end $$;
alter table public.einv_docs enable row level security;
revoke all on public.einv_docs from public, anon, authenticated;

-- السيرفر: يبلّش إرسال فاتورة. نفس الفاتورة دايماً بترجع بنفس الـ UUID والعدّاد، وطلبين مع بعض ما بيحرقوا رقم
create or replace function public.einv_begin(p_company uuid, p_invoice text, p_kind text, p_no text, p_total numeric)
returns public.einv_docs language plpgsql security definer set search_path = public as $$
declare d public.einv_docs; n bigint;
begin
  perform 1 from public.einv_cfg where company_id = p_company for update;   -- طلب واحد لكل شركة بنفس اللحظة
  if not found then raise exception 'not_linked'; end if;
  select * into d from public.einv_docs where company_id = p_company and invoice_id = p_invoice;
  if found then return d; end if;
  update public.einv_cfg set counter = greatest(counter, coalesce((select max(icv) from public.einv_docs where company_id = p_company), 0)) + 1
   where company_id = p_company returning counter into n;
  insert into public.einv_docs(company_id, invoice_id, kind, inv_no, uuid, icv, total)
    values (p_company, p_invoice, p_kind, p_no, gen_random_uuid(), n, p_total) returning * into d;
  return d;
end $$;

-- السيرفر: يكتب حالة الإرسال على الفاتورة بدون ما يلمس باقي بياناتها
create or replace function public.einv_mark(p_company uuid, p_invoice text, p_einv jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare cur jsonb; e jsonb := p_einv;
begin
  select data into cur from public.records where company_id = p_company and col = 'invoices' and id = p_invoice;
  if not found then return false; end if;
  if pg_column_size(cur || jsonb_build_object('einv', e)) > 15000 then e := e - 'qr'; end if;   -- الفاتورة كبيرة: الـ QR بيضل بسجل الإرسال
  perform set_config('daftar.einv_server', 'on', true);
  update public.records set data = data || jsonb_build_object('einv', e)
   where company_id = p_company and col = 'invoices' and id = p_invoice;
  perform set_config('daftar.einv_server', 'off', true);
  return true;
end $$;
revoke all on function public.einv_begin(uuid, text, text, text, numeric) from public, anon, authenticated;
revoke all on function public.einv_mark(uuid, text, jsonb) from public, anon, authenticated;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    grant execute on function public.einv_begin(uuid, text, text, text, numeric) to service_role;
    grant execute on function public.einv_mark(uuid, text, jsonb) to service_role;
    grant select, insert, update, delete on public.einv_cfg, public.einv_docs to service_role;
    grant usage, select on sequence public.einv_docs_id_seq to service_role;
  end if;
end $$;
drop function if exists public.einv_take_icv(uuid);

-- للتطبيق: هل الشركة مربوطة؟ (بدون المفاتيح)
create or replace function public.einv_info()
returns json language plpgsql stable security definer set search_path = public as $$
declare c public.einv_cfg;
begin
  select * into c from public.einv_cfg where company_id = public.my_company();
  if not found or c.client_enc = '' then
    return json_build_object('on', false, 'tin', c.tin, 'name', c.seller_name, 'reg', c.reg, 'seq', c.seq);
  end if;
  return json_build_object('on', true, 'tin', c.tin, 'name', c.seller_name, 'reg', c.reg, 'seq', c.seq,
    'hint', c.client_hint, 'count', (select count(*) from public.einv_docs d where d.company_id = c.company_id and d.status = 'ok'), 'at', c.updated_at);
end $$;
-- للتطبيق: الـ QR الرسمي لفاتورة انبعتت (لو ما انحفظ على الفاتورة نفسها)
create or replace function public.einv_qr(p_invoice text)
returns text language sql stable security definer set search_path = public as $$
  select qr from public.einv_docs where company_id = public.my_company() and invoice_id = p_invoice and status = 'ok'
$$;
revoke all on function public.einv_info() from public, anon;
revoke all on function public.einv_qr(text) from public, anon;
grant execute on function public.einv_info() to authenticated;
grant execute on function public.einv_qr(text) to authenticated;

-- حماية الفواتير:
--   - حالة الإرسال (data.einv) بيكتبها السيرفر بس. أي حفظ من التطبيق بيحتفظ بالحالة المخزّنة زي ما هي.
--   - الفاتورة اللي انبعتت أو عم تنبعت: ما بتنحذف، وما بيتغيّر فيها إشي بيروح للضريبة.
create or replace function public._einv_lock()
returns trigger language plpgsql set search_path = public as $$
declare k text; stored jsonb; server boolean := current_user = 'service_role' or coalesce(current_setting('daftar.einv_server', true), '') = 'on';
begin
  if tg_op = 'DELETE' then
    if old.col = 'invoices' and old.data->'einv'->>'status' in ('ok', 'pending')
       and exists (select 1 from public.companies where id = old.company_id) then
      raise exception 'einv_locked' using errcode = 'P0001';
    end if;
    return old;
  end if;
  if tg_op = 'UPDATE' and old.col = 'invoices' and new.col is distinct from old.col
     and old.data->'einv'->>'status' in ('ok', 'pending') then
    raise exception 'einv_locked' using errcode = 'P0001';
  end if;
  if new.col <> 'invoices' then return new; end if;
  if not server then
    if tg_op = 'UPDATE' then stored := old.data->'einv';
    else select r.data->'einv' into stored from public.records r where r.company_id = new.company_id and r.col = new.col and r.id = new.id;
    end if;
    new.data := new.data - 'einv';
    if stored is not null and jsonb_typeof(stored) = 'object' then new.data := new.data || jsonb_build_object('einv', stored); end if;
  end if;
  if tg_op = 'UPDATE' and old.data->'einv'->>'status' in ('ok', 'pending') then
    foreach k in array array['lines', 'partyId', 'date', 'dueDate', 'inst', 'notes', 'no', 'type', 'discount', 'incTax', 'void', 'srcId'] loop
      if new.data->k is distinct from old.data->k then
        raise exception 'einv_locked' using errcode = 'P0001';
      end if;
    end loop;
  end if;
  return new;
end $$;
revoke all on function public._einv_lock() from public, anon, authenticated;
drop trigger if exists records_einv_lock_trg on public.records;
create trigger records_einv_lock_trg before insert or update or delete on public.records
  for each row execute function public._einv_lock();

-- للتأكد
select (select count(*) from pg_trigger where tgname in ('records_einv_lock_trg', 'records_guard_trg')) as triggers,
       (select count(*) from information_schema.tables where table_name in ('einv_cfg', 'einv_docs')) as tables;
