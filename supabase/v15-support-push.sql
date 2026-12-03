-- =====================================================================
-- دفتر v15: إشعارات الدعم، إشعارات مجدولة، وحماية البيانات من الضياع
-- آمن تشغيله أكثر من مرة. ما بيحذف ولا بيغيّر أي بيانات موجودة.
--   1) لما حدا يبعت للدعم ← إشعار على تلفون الأدمن
--   2) لما الأدمن يرد ← إشعار على تلفون الزبون «رد فريق دفتر»
--   3) إشعارات مجدولة (مرة وحدة، كل يوم، كل أسبوع) من لوحة الإدارة
--   4) سلة محذوفات: أي سجل بينحذف أو بيتعدّل بتنحفظ نسخته القديمة 30 يوم،
--      وبتقدر ترجّعها من لوحة الإدارة (بدون ما تشوف أرقام الشركة)
-- =====================================================================

-- ---------- 1+2) تذاكر الدعم: مين لازم يوصله إشعار ----------
alter table public.support_tickets add column if not exists notify_admin boolean not null default false;
alter table public.support_tickets add column if not exists notify_user  boolean not null default false;
create index if not exists tickets_notify_idx on public.support_tickets(updated_at) where notify_admin or notify_user;

create or replace function public.tickets_notify_trg()
returns trigger language plpgsql set search_path = public as $$
declare last_role text;
begin
  if tg_op = 'INSERT' then
    new.notify_admin := true;
    return new;
  end if;
  if jsonb_array_length(coalesce(new.messages,'[]'::jsonb)) > jsonb_array_length(coalesce(old.messages,'[]'::jsonb)) then
    last_role := new.messages->-1->>'role';
    if last_role = 'user' then new.notify_admin := true;
    elsif last_role = 'support' and new.user_id is not null then new.notify_user := true; end if;
  end if;
  return new;
end $$;
drop trigger if exists tickets_notify on public.support_tickets;
create trigger tickets_notify before insert or update on public.support_tickets for each row execute function public.tickets_notify_trg();
revoke all on function public.tickets_notify_trg() from public, anon, authenticated;

-- ---------- أجهزة الأدمن (تنبيهات الدعم على تلفونك) ----------
alter table public.push_subs add column if not exists admin boolean not null default false;
create index if not exists push_subs_admin_idx on public.push_subs(admin) where admin;

create or replace function public.admin_push_subscribe(p_endpoint text, p_p256dh text, p_auth text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if not public.is_platform_admin() then raise exception 'forbidden'; end if;
  if p_endpoint is null or char_length(p_endpoint) > 800 or not public._push_host_ok(p_endpoint) then raise exception 'bad endpoint'; end if;
  if p_p256dh !~ '^[A-Za-z0-9_-]{80,100}$' or p_auth !~ '^[A-Za-z0-9_-]{16,32}$' then raise exception 'bad keys'; end if;
  insert into public.push_subs(user_id, company_id, endpoint, p256dh, auth, lang, morning, evening, news, admin)
  values (auth.uid(), null, p_endpoint, p_p256dh, p_auth, 'ar', false, false, false, true)
  on conflict (endpoint) do update set user_id = excluded.user_id, company_id = null, p256dh = excluded.p256dh, auth = excluded.auth,
         morning = false, evening = false, news = false, admin = true, fails = 0;
  perform public._admin_log('push_device_on', null);
  return true;
end $$;
create or replace function public.admin_push_unsubscribe(p_endpoint text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if not public.is_platform_admin() then raise exception 'forbidden'; end if;
  delete from public.push_subs where endpoint = p_endpoint and admin;
  perform public._admin_log('push_device_off', null);
  return found;
end $$;
-- لو حساب عادي اشترك بجهاز كان للأدمن، الجهاز بيرجع عادي
create or replace function public.push_subs_admin_guard()
returns trigger language plpgsql set search_path = public as $$
begin
  if new.admin and not exists (select 1 from public.platform_admins where user_id = new.user_id) then new.admin := false; end if;
  return new;
end $$;
drop trigger if exists push_subs_admin_guard on public.push_subs;
create trigger push_subs_admin_guard before insert or update on public.push_subs for each row execute function public.push_subs_admin_guard();
revoke all on function public.push_subs_admin_guard() from public, anon, authenticated;

-- ---------- 3) إشعارات مجدولة ----------
create table if not exists public.push_schedule (
  id         bigserial primary key,
  title      text not null check (char_length(title) between 2 and 80),
  body       text not null check (char_length(body) between 2 and 400),
  url        text not null default '/app/' check (url ~ '^/[A-Za-z0-9/_\-.?=&#]*$' and char_length(url) <= 120),
  target     text not null default 'all' check (target in ('all','owners')),
  send_at    timestamptz not null,
  repeat     text not null default 'none' check (repeat in ('none','daily','weekly')),
  active     boolean not null default true,
  sent_count int not null default 0,
  last_sent  timestamptz,
  created_by uuid,
  created_at timestamptz not null default now()
);
alter table public.push_schedule enable row level security;
revoke all on public.push_schedule from anon, authenticated;

create or replace function public.admin_push_schedules()
returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_platform_admin() then raise exception 'forbidden'; end if;
  return (select coalesce(json_agg(s order by s.active desc, s.send_at), '[]'::json) from
    (select id, title, body, url, target, send_at, repeat, active, sent_count, last_sent from public.push_schedule order by active desc, send_at limit 50) s);
end $$;

create or replace function public.admin_push_schedule_save(p_id bigint, p_title text, p_body text, p_url text, p_target text,
                                                           p_send_at timestamptz, p_repeat text, p_active boolean default true)
returns bigint language plpgsql security definer set search_path = public as $$
declare v_id bigint; v_url text := coalesce(nullif(trim(p_url),''), '/app/');
begin
  if not public.is_platform_admin() then raise exception 'forbidden'; end if;
  if coalesce(char_length(trim(p_title)),0) < 2 or coalesce(char_length(trim(p_body)),0) < 2 then raise exception 'empty'; end if;
  if v_url !~ '^/[A-Za-z0-9/_\-.?=&#]*$' then v_url := '/app/'; end if;
  if p_send_at is null then raise exception 'no time'; end if;
  if p_id is null and (select count(*) from public.push_schedule where active) >= 20 then raise exception 'too many'; end if;
  if p_id is null then
    insert into public.push_schedule(title, body, url, target, send_at, repeat, active, created_by)
    values (left(trim(p_title),80), left(trim(p_body),400), left(v_url,120), case when p_target='owners' then 'owners' else 'all' end,
            p_send_at, case when p_repeat in ('daily','weekly') then p_repeat else 'none' end, coalesce(p_active,true), auth.uid())
    returning id into v_id;
  else
    update public.push_schedule set title = left(trim(p_title),80), body = left(trim(p_body),400), url = left(v_url,120),
           target = case when p_target='owners' then 'owners' else 'all' end, send_at = p_send_at,
           repeat = case when p_repeat in ('daily','weekly') then p_repeat else 'none' end, active = coalesce(p_active,true)
     where id = p_id returning id into v_id;
  end if;
  perform public._admin_log('push_schedule', left(trim(p_title),80));
  return v_id;
end $$;

create or replace function public.admin_push_schedule_delete(p_id bigint)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if not public.is_platform_admin() then raise exception 'forbidden'; end if;
  delete from public.push_schedule where id = p_id;
  perform public._admin_log('push_schedule_del', p_id::text);
  return found;
end $$;

-- حالة الإشعارات للوحة الإدارة (بتكمّل admin_push_info)
create or replace function public.admin_push_info()
returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_platform_admin() then raise exception 'forbidden'; end if;
  return json_build_object(
    'subs', (select count(*) from public.push_subs where not admin),
    'users', (select count(distinct user_id) from public.push_subs where not admin),
    'news', (select count(*) from public.push_subs where not admin and news),
    'companies', (select count(distinct company_id) from public.push_subs where not admin and company_id is not null),
    'all_companies', (select count(*) from public.companies),
    'admin_devices', (select count(*) from public.push_subs where admin),
    'last_ok', (select max(last_ok) from public.push_subs where not admin),
    'log', (select coalesce(json_agg(l order by l.at desc), '[]'::json) from (select title, body, target, sent, failed, at from public.push_log order by at desc limit 30) l));
end $$;

-- ---------- السيرفر بس (Edge Function): شو لازم ينبعت هلأ ----------
-- بترجّع الشغل وبتعلّمه «انبعت» بنفس اللحظة، فما في إشعار بيوصل مرتين.
create or replace function public._push_claim()
returns json language plpgsql security definer set search_path = public as $$
declare a json; u json; b json;
begin
  with x as (update public.support_tickets set notify_admin = false
               where id in (select id from public.support_tickets where notify_admin order by updated_at limit 50 for update skip locked)
             returning id, name, subject, messages, company_id, user_id, created_at, updated_at)
  select coalesce(json_agg(json_build_object('id', x.id, 'who', coalesce(c.name, nullif(x.name,''), 'زائر'),
           'text', left(coalesce(x.messages->-1->>'text', x.subject, ''), 300), 'first', x.updated_at <= x.created_at + interval '2 seconds')), '[]'::json)
    into a from x left join public.companies c on c.id = x.company_id;

  with x as (update public.support_tickets set notify_user = false
               where id in (select id from public.support_tickets where notify_user order by updated_at limit 50 for update skip locked)
             returning id, user_id, messages)
  select coalesce(json_agg(json_build_object('id', x.id, 'user_id', x.user_id, 'text', left(coalesce(x.messages->-1->>'text',''), 300))), '[]'::json)
    into u from x where x.user_id is not null;

  with due as (select id from public.push_schedule where active and send_at <= now() order by send_at limit 5 for update skip locked),
       x as (update public.push_schedule s set
               sent_count = s.sent_count + 1, last_sent = now(),
               -- التكرار بيمشي لأقرب موعد جاي (لو السيرفر وقف يوم، ما بيبعت كل الأيام الفايتة)
               send_at = case s.repeat
                 when 'daily'  then s.send_at + (ceil(extract(epoch from (now() - s.send_at)) / 86400.0 + 0.000001)) * interval '1 day'
                 when 'weekly' then s.send_at + (ceil(extract(epoch from (now() - s.send_at)) / 604800.0 + 0.000001)) * interval '7 days'
                 else s.send_at end,
               active = s.repeat <> 'none'
             from due where s.id = due.id
             returning s.id, s.title, s.body, s.url, s.target)
  select coalesce(json_agg(json_build_object('id', id, 'title', title, 'body', body, 'url', url, 'target', target)), '[]'::json) into b from x;

  return json_build_object('admin', a, 'user', u, 'broadcast', b);
end $$;
revoke all on function public._push_claim() from public, anon, authenticated;
do $$ begin grant execute on function public._push_claim() to service_role; exception when undefined_object then null; end $$;

-- ---------- كلمة سر داخلية للمهام المجدولة (بتنولد هون وما بتطلع من قاعدة البيانات) ----------
create table if not exists public.app_secrets (name text primary key, value text not null, created_at timestamptz not null default now());
alter table public.app_secrets enable row level security;
revoke all on public.app_secrets from anon, authenticated;
insert into public.app_secrets(name, value) values ('cron', left(replace(gen_random_uuid()::text,'-','') || replace(gen_random_uuid()::text,'-',''), 48)) on conflict (name) do nothing;

-- ---------- 4) حماية البيانات: سلة محذوفات 30 يوم ----------
-- أي سجل بينحذف أو بيتعدّل، نسخته القديمة بتنحفظ هون. ما حدا بيقدر يقرأ هالجدول من التطبيق.
create table if not exists public.records_history (
  id         bigserial primary key,
  company_id uuid not null,
  col        text not null,
  rec_id     text not null,
  data       jsonb not null,
  op         text not null check (op in ('UPDATE','DELETE')),
  user_id    uuid,
  at         timestamptz not null default now()
);
create index if not exists records_history_co_idx on public.records_history(company_id, at desc);
create index if not exists records_history_at_idx on public.records_history(at);
alter table public.records_history enable row level security;
revoke all on public.records_history from anon, authenticated;

create or replace function public.records_history_trg()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'UPDATE' and new.data = old.data then return new; end if;
  -- حذف الشركة كلها (حذف الحساب بطلب صاحبه): ما بنحتفظ بإشي
  if not exists (select 1 from public.companies where id = old.company_id) then return old; end if;
  insert into public.records_history(company_id, col, rec_id, data, op, user_id) values (old.company_id, old.col, old.id, old.data, tg_op, auth.uid());
  if tg_op = 'DELETE' then return old; end if;
  return new;
end $$;
drop trigger if exists records_history on public.records;
create trigger records_history after update or delete on public.records for each row execute function public.records_history_trg();
revoke all on function public.records_history_trg() from public, anon, authenticated;

create or replace function public.companies_history_cleanup()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  delete from public.records_history where company_id = old.id;
  return old;
end $$;
drop trigger if exists companies_history_cleanup on public.companies;
create trigger companies_history_cleanup after delete on public.companies for each row execute function public.companies_history_cleanup();
revoke all on function public.companies_history_cleanup() from public, anon, authenticated;

-- إصلاح: «حذف حساب الشركة» كان بيفشل إذا الشركة فيها بيانات (سجل النشاط كان بيحاول يكتب عن شركة انحذفت)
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
revoke all on function public.records_activity() from public, anon, authenticated;

-- الأدمن: كم سجل انحذف من شركة (أعداد بس، بدون أرقام أو أسماء)
create or replace function public.admin_trash_info(p_company uuid)
returns json language plpgsql security definer set search_path = public as $$
begin
  if not public.is_platform_admin() then raise exception 'forbidden'; end if;
  perform public._admin_log('trash_view', p_company::text);
  return (select coalesce(json_agg(x order by x.last desc), '[]'::json) from (
    select h.col, count(distinct h.rec_id) as n, max(h.at) as last, min(h.at) as first
      from public.records_history h
     where h.company_id = p_company and h.op = 'DELETE' and h.at > now() - interval '30 days'
       and not exists (select 1 from public.records r where r.company_id = h.company_id and r.col = h.col and r.id = h.rec_id)
     group by h.col) x);
end $$;

-- الأدمن: رجّع كل اللي انحذف من شركة من وقت معيّن (آخر نسخة من كل سجل، وما بيكتب فوق إشي موجود)
create or replace function public.admin_restore_deleted(p_company uuid, p_since timestamptz, p_col text default null)
returns int language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not public.is_platform_admin() then raise exception 'forbidden'; end if;
  if not exists (select 1 from public.companies where id = p_company) then raise exception 'no company'; end if;
  with last_copy as (
    select distinct on (h.col, h.rec_id) h.col, h.rec_id, h.data
      from public.records_history h
     where h.company_id = p_company and h.op = 'DELETE' and h.at >= coalesce(p_since, now() - interval '30 days')
       and (p_col is null or h.col = p_col)
     order by h.col, h.rec_id, h.at desc)
  insert into public.records(company_id, col, id, data)
  select p_company, l.col, l.rec_id, l.data from last_copy l
   where not exists (select 1 from public.records r where r.company_id = p_company and r.col = l.col and r.id = l.rec_id)
  on conflict do nothing;
  get diagnostics n = row_count;
  perform public._admin_log('trash_restore', p_company::text || ' · ' || n);
  return n;
end $$;

-- التنظيف الأسبوعي صار كمان بيمسح النسخ الأقدم من 30 يوم
create or replace function public.trim_logs()
returns void language sql security definer set search_path = public as $$
  delete from public.record_activity where at < now() - interval '180 days';
  delete from public.push_log where at < now() - interval '365 days';
  delete from public.records_history where at < now() - interval '30 days';
$$;
revoke all on function public.trim_logs() from public, anon, authenticated;

-- ---------- الصلاحيات ----------
revoke all on function public.admin_push_subscribe(text,text,text) from public, anon;
revoke all on function public.admin_push_unsubscribe(text) from public, anon;
revoke all on function public.admin_push_schedules() from public, anon;
revoke all on function public.admin_push_schedule_save(bigint,text,text,text,text,timestamptz,text,boolean) from public, anon;
revoke all on function public.admin_push_schedule_delete(bigint) from public, anon;
revoke all on function public.admin_push_info() from public, anon;
revoke all on function public.admin_trash_info(uuid) from public, anon;
revoke all on function public.admin_restore_deleted(uuid,timestamptz,text) from public, anon;
grant execute on function public.admin_push_subscribe(text,text,text) to authenticated;
grant execute on function public.admin_push_unsubscribe(text) to authenticated;
grant execute on function public.admin_push_schedules() to authenticated;
grant execute on function public.admin_push_schedule_save(bigint,text,text,text,text,timestamptz,text,boolean) to authenticated;
grant execute on function public.admin_push_schedule_delete(bigint) to authenticated;
grant execute on function public.admin_push_info() to authenticated;
grant execute on function public.admin_trash_info(uuid) to authenticated;
grant execute on function public.admin_restore_deleted(uuid,timestamptz,text) to authenticated;

-- ---------- المهام المجدولة (pg_cron + pg_net، موجودين بـ Supabase) ----------
--  · كل دقيقتين: إشعارات الدعم والإشعارات المجدولة
--  · 8 الصبح بتوقيت عمّان: «شو عليك اليوم» · 9 بالليل: «ملخص اليوم»
do $outer$
declare j record; base text := 'https://ujqrkwqvwsygjeqvwiqm.supabase.co/functions/v1/push';
  anon text := 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVqcXJrd3F2d3N5Z2plcXZ3aXFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE4MTQzNDYsImV4cCI6MjEwNzM5MDM0Nn0.54y3JG9iCgi-zTdyQDEcldlPo5rojolvWuD3HRmU2f4';
  hdr text;
begin
  begin
    create extension if not exists pg_cron;
    create extension if not exists pg_net;
  exception when others then
    raise notice 'pg_cron / pg_net مش موجودين هون: %', sqlerrm; return;
  end;
  -- شيل أي مهمة قديمة بتنادي الإشعارات (عشان ما يصير إشي مكرر)
  for j in select jobid from cron.job where command ilike '%functions/v1/push%' or jobname like 'daftar-push%' or jobname like 'daftar-digest%' loop
    perform cron.unschedule(j.jobid);
  end loop;
  hdr := format('jsonb_build_object(''content-type'',''application/json'',''apikey'',%L,''authorization'',%L,''x-cron-secret'',(select value from public.app_secrets where name=''cron''))', anon, 'Bearer ' || anon);
  perform cron.schedule('daftar-push-ping', '*/2 * * * *',
    format('select net.http_post(url := %L, headers := %s, body := ''{"mode":"ping"}''::jsonb, timeout_milliseconds := 20000)', base, hdr));
  perform cron.schedule('daftar-digest-morning', '0 5 * * *',
    format('select net.http_post(url := %L, headers := %s, body := ''{"mode":"digest","slot":"morning"}''::jsonb, timeout_milliseconds := 60000)', base, hdr));
  perform cron.schedule('daftar-digest-evening', '0 18 * * *',
    format('select net.http_post(url := %L, headers := %s, body := ''{"mode":"digest","slot":"evening"}''::jsonb, timeout_milliseconds := 60000)', base, hdr));
end $outer$;

-- النتيجة: لازم يطلعلك هون المهام الأربعة (daftar-push-ping, daftar-digest-morning, daftar-digest-evening, daftar-trim-logs)
select jobname, schedule from cron.job where jobname like 'daftar-%' order by jobname;
