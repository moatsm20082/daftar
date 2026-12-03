-- =====================================================================
-- دفتر v16: دخول بـ Google من التطبيق المثبّت، ورسالة ترحيب لكل شركة جديدة
-- آمن تشغيله أكثر من مرة. ما بيحذف ولا بيغيّر أي بيانات موجودة.
-- =====================================================================

-- 1) تسليم الدخول من صفحة Google للتطبيق المثبّت (الآيفون بيفتح Google بنافذة منفصلة)
--    رمز عشوائي طويل بيعرفه التطبيق بس، وبينمسح أول ما ينقرأ أو بعد 5 دقايق.
create table if not exists public.oauth_handoff (
  nonce      text primary key check (char_length(nonce) between 40 and 100),
  token      text not null check (char_length(token) between 10 and 2000),
  created_at timestamptz not null default now()
);
alter table public.oauth_handoff enable row level security;
revoke all on public.oauth_handoff from anon, authenticated;

create or replace function public.oauth_handoff_put(p_nonce text, p_token text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if p_nonce !~ '^[A-Za-z0-9_-]{40,100}$' or coalesce(char_length(p_token),0) not between 10 and 2000 then raise exception 'bad'; end if;
  delete from public.oauth_handoff where created_at < now() - interval '5 minutes';
  insert into public.oauth_handoff(nonce, token) values (p_nonce, p_token) on conflict (nonce) do nothing;
  return found;
end $$;

create or replace function public.oauth_handoff_take(p_nonce text)
returns text language plpgsql security definer set search_path = public as $$
declare v text;
begin
  if p_nonce !~ '^[A-Za-z0-9_-]{40,100}$' then return null; end if;
  delete from public.oauth_handoff where nonce = p_nonce and created_at > now() - interval '5 minutes' returning token into v;
  return v;
end $$;
revoke all on function public.oauth_handoff_put(text,text) from public;
revoke all on function public.oauth_handoff_take(text) from public;
grant execute on function public.oauth_handoff_put(text,text) to anon, authenticated;
grant execute on function public.oauth_handoff_take(text) to anon, authenticated;

-- 2) رسالة ترحيب من فريق دفتر لكل شركة جديدة (بتبين بالدعم مع نقطة «وصلك رد»)
--    وكمان بتوصلك إنت على تلفون الإدارة: «شركة جديدة سجّلت»
create or replace function public.companies_welcome()
returns trigger language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); en boolean := coalesce(new.settings->>'lang','ar') = 'en';
begin
  if uid is null then return new; end if;
  insert into public.support_tickets(company_id, user_id, subject, status, messages)
  values (new.id, uid, case when en then 'Welcome to Daftar' else 'أهلاً فيك بدفتر' end, 'answered',
    jsonb_build_array(jsonb_build_object('role','support','at',now(),'text',
      case when en then 'Welcome to Daftar 👋 I''m from the support team. If you need any help getting started, write to me here and I''ll answer. Tip: start by recording your first expense or invoice, and Daftar works out the rest for you.'
      else 'أهلاً فيك بدفتر 👋 أنا من فريق الدعم. إذا احتجت أي مساعدة بالبداية، اكتبلي هون وبرد عليك. نصيحة: ابدأ بتسجيل أول مصروف أو أول فاتورة، ودفتر بيحسبلك الباقي لحاله.' end)));
  return new;
exception when others then return new;   -- الترحيب ما لازم أبداً يوقّف إنشاء شركة
end $$;
drop trigger if exists companies_welcome on public.companies;
create trigger companies_welcome after insert on public.companies for each row execute function public.companies_welcome();
revoke all on function public.companies_welcome() from public, anon, authenticated;

-- الترحيب بيروح للأدمن كتنبيه «شركة جديدة» (مش كرسالة دعم)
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

create or replace function public._push_claim()
returns json language plpgsql security definer set search_path = public as $$
declare a json; u json; b json;
begin
  with x as (update public.support_tickets set notify_admin = false
               where id in (select id from public.support_tickets where notify_admin order by updated_at limit 50 for update skip locked)
             returning id, name, subject, messages, company_id, user_id, created_at, updated_at)
  select coalesce(json_agg(json_build_object('id', x.id, 'who', coalesce(c.name, nullif(x.name,''), 'زائر'),
           'kind', case when jsonb_array_length(x.messages) = 1 and x.messages->0->>'role' = 'support' then 'signup' else 'ticket' end,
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

select 'v16 تمام' as done;
