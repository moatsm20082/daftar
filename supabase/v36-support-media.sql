-- =====================================================================
-- v36: صور وفيديو ورسائل صوتية بمحادثات الدعم + فتح لوحة الإدارة بـ Face ID
-- شغّله مرة وحدة بـ Supabase → SQL Editor. آمن تشغّله أكثر من مرة.
--
-- 1) الملفات: بـ bucket خاص اسمه "support" (مش عام). كل تذكرة إلها مجلد باسم رقمها:
--    support/<ticket id>/<random>.<ext>
--    صاحب التذكرة والأدمن بس بيقدروا يرفعوا أو يشوفوا ملفات هالمجلد، وكل عرض بيكون برابط مؤقت.
-- 2) Face ID: مفاتيح الدخول (passkeys) بتنحفظ هون، والتحقق منها بيصير بالسيرفر
--    (Edge Function "admin-passkey"). الدخول بـ Face ID بيفتح اللوحة لهالجلسة بس، لمدة 8 ساعات.
--    الكود (التحقق بخطوتين) بيضل شغّال زي ما هو كبديل.
-- =====================================================================

-- ---------- 1) bucket خاص للدعم: 25 ميجا للملف، صور وفيديو وصوت بس ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('support', 'support', false, 26214400,
  array['image/jpeg','image/png','image/webp',
        'video/mp4','video/quicktime','video/webm',
        'audio/webm','audio/mp4','audio/mpeg','audio/ogg','audio/aac','audio/x-m4a'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- مين بيقدر يلمس مجلد تذكرة: صاحبها، أو أدمن فاتح اللوحة
create or replace function public._support_can(p_name text)
returns boolean language plpgsql stable security definer set search_path = public, storage as $$
declare f text[]; tid uuid;
begin
  f := storage.foldername(p_name);
  if f is null or array_length(f, 1) <> 1 or f[1] !~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then return false; end if;
  tid := f[1]::uuid;
  return exists (select 1 from public.support_tickets t where t.id = tid and (t.user_id = auth.uid() or public.is_platform_admin()));
end $$;
revoke all on function public._support_can(text) from public, anon;
grant execute on function public._support_can(text) to authenticated;

drop policy if exists support_read   on storage.objects;
drop policy if exists support_insert on storage.objects;
drop policy if exists support_delete on storage.objects;
create policy support_read on storage.objects for select to authenticated
  using (bucket_id = 'support' and public._support_can(name));
create policy support_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'support' and public._support_can(name));
-- الحذف للأدمن بس (تنظيف الملفات القديمة). ما في تعديل لحدا.
create policy support_delete on storage.objects for delete to authenticated
  using (bucket_id = 'support' and public.is_platform_admin());

-- رسالة فيها ملف: نفس الرسالة العادية + att {path, kind, dur}
-- النص الافتراضي (إذا ما كتب إشي) بيوصل كمان بإشعار الدعم
create or replace function public._msg_att(p_role text, p_text text, p_tid uuid, p_path text, p_kind text, p_dur int)
returns jsonb language plpgsql stable security definer set search_path = public, storage as $$
declare o record; txt text;
begin
  if p_kind not in ('image','video','audio') then raise exception 'bad kind'; end if;
  if p_path is null or p_path !~ ('^' || p_tid::text || '/[A-Za-z0-9_-]{8,64}\.(jpg|png|webp|mp4|mov|webm|m4a|mp3|ogg|aac)$') then raise exception 'bad path'; end if;
  -- الملف لازم يكون فعلاً انرفع، ومن نفس الشخص، وبالنوع الصح
  select ob.metadata, ob.owner_id, ob.owner into o from storage.objects ob where ob.bucket_id = 'support' and ob.name = p_path;
  if not found then raise exception 'no file'; end if;
  if coalesce(o.owner_id, o.owner::text, '') <> auth.uid()::text then raise exception 'not your file'; end if;
  -- the file's real type has to match: image/… for a photo, video/… for a video, audio/… for a voice note
  if split_part(coalesce(o.metadata->>'mimetype',''), '/', 1) is distinct from p_kind and not (p_kind = 'audio' and o.metadata->>'mimetype' like 'audio/%') then raise exception 'bad type'; end if;
  txt := nullif(trim(coalesce(p_text,'')), '');
  if txt is null then txt := case p_kind when 'image' then '📷 صورة' when 'video' then '🎥 فيديو' else '🎤 رسالة صوتية' end; end if;
  return jsonb_build_object('role', p_role, 'text', left(txt, 4000), 'at', now(),
    'att', jsonb_build_object('path', p_path, 'kind', p_kind,
      'dur', case when p_dur between 0 and 600 then p_dur else null end,
      'size', coalesce((o.metadata->>'size')::bigint, 0)));
end $$;
revoke all on function public._msg_att(text, text, uuid, text, text, int) from public, anon, authenticated;

-- المستخدم: يبعت ملف على تذكرته
create or replace function public.ticket_attach(p_id uuid, p_path text, p_kind text, p_text text default null, p_dur int default null)
returns boolean language plpgsql security definer set search_path = public as $$
declare m jsonb; n int;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if not exists (select 1 from public.support_tickets where id = p_id and user_id = auth.uid()) then return false; end if;
  -- حد معقول: 20 ملف باليوم لكل شخص
  select count(*) into n from public.support_tickets t, jsonb_array_elements(t.messages) x
   where t.user_id = auth.uid() and x ? 'att' and x->>'role' = 'user' and (x->>'at')::timestamptz > now() - interval '1 day';
  if n >= 20 then raise exception 'too many files'; end if;
  m := public._msg_att('user', p_text, p_id, p_path, p_kind, p_dur);
  update public.support_tickets
     set messages = case when jsonb_array_length(messages) >= 60 then messages else messages || jsonb_build_array(m) end,
         status = 'open', updated_at = now()
   where id = p_id and user_id = auth.uid();
  return found;
end $$;

-- الأدمن: يبعت ملف بالرد
create or replace function public.admin_attach(p_id uuid, p_path text, p_kind text, p_text text default null, p_dur int default null)
returns boolean language plpgsql security definer set search_path = public as $$
declare m jsonb;
begin
  if not public.is_platform_admin() then raise exception 'forbidden'; end if;
  perform public._admin_log('reply_file', p_id::text);
  m := public._msg_att('support', p_text, p_id, p_path, p_kind, p_dur);
  update public.support_tickets
     set messages = messages || jsonb_build_array(m), status = 'answered', updated_at = now()
   where id = p_id;
  return found;
end $$;

-- الأدمن: ملفات لازم تنحذف — تذاكر مسكّرة من أكثر من 90 يوم، أو تذكرتها انحذفت،
-- أو ملفات انرفعت وما انبعتت (أقدم من يوم وما إلها رسالة)
create or replace function public.admin_support_cleanup_list()
returns json language plpgsql stable security definer set search_path = public, storage as $$
begin
  if not public.is_platform_admin() then raise exception 'forbidden'; end if;
  return (select coalesce(json_agg(o.name), '[]'::json) from (
    select ob.name from storage.objects ob
    left join public.support_tickets t on t.id::text = split_part(ob.name, '/', 1)
    where ob.bucket_id = 'support' and ob.created_at < now() - interval '1 day'
      and ( t.id is null
         or (t.status = 'closed' and t.updated_at < now() - interval '90 days')
         or not exists (select 1 from jsonb_array_elements(t.messages) x where x->'att'->>'path' = ob.name) )
    order by ob.created_at limit 500) o);
end $$;

revoke all on function public.ticket_attach(uuid, text, text, text, int)  from public, anon;
revoke all on function public.admin_attach(uuid, text, text, text, int)   from public, anon;
revoke all on function public.admin_support_cleanup_list()               from public, anon;
grant execute on function public.ticket_attach(uuid, text, text, text, int) to authenticated;
grant execute on function public.admin_attach(uuid, text, text, text, int)  to authenticated;
grant execute on function public.admin_support_cleanup_list()              to authenticated;

-- ---------- 2) Face ID للوحة الإدارة ----------
-- كل الجداول هون للسيرفر بس (Edge Function بمفتاح الخدمة). ولا مستخدم بيقدر يقرأها أو يكتب فيها.
create table if not exists public.admin_passkeys (
  id           text primary key check (char_length(id) between 16 and 512),
  user_id      uuid not null references auth.users(id) on delete cascade,
  public_key   text not null check (char_length(public_key) < 2000),
  counter      bigint not null default 0,
  transports   text[] not null default '{}',
  device       text check (device is null or char_length(device) <= 80),
  created_at   timestamptz not null default now(),
  last_used_at timestamptz
);
create table if not exists public.admin_pk_challenges (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references auth.users(id) on delete cascade,
  kind       text not null check (kind in ('reg','auth')),
  challenge  text not null check (char_length(challenge) between 16 and 200),
  created_at timestamptz not null default now()
);
create table if not exists public.admin_pk_grants (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  used       boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.admin_unlocks (
  session_id uuid primary key,
  user_id    uuid not null references auth.users(id) on delete cascade,
  via        text not null default 'passkey',
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
alter table public.admin_passkeys      enable row level security;
alter table public.admin_pk_challenges enable row level security;
alter table public.admin_pk_grants     enable row level security;
alter table public.admin_unlocks       enable row level security;
revoke all on public.admin_passkeys, public.admin_pk_challenges, public.admin_pk_grants, public.admin_unlocks from anon, authenticated;

-- الأدمن: (١) بجدول platform_admins (٢) مش عضو بشركة (٣) يا داخل بالكود (aal2)، يا فاتح بـ Face ID لهالجلسة
create or replace function public.is_platform_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select auth.uid() is not null
     and exists (select 1 from public.platform_admins where user_id = auth.uid())
     and not exists (select 1 from public.members where user_id = auth.uid())
     and ( coalesce(auth.jwt()->>'aal','aal1') = 'aal2'
        or exists (select 1 from public.admin_unlocks u
                    where u.user_id = auth.uid() and u.expires_at > now()
                      and u.session_id::text = coalesce(auth.jwt()->>'session_id','')) )
$$;

create or replace function public.admin_whoami()
returns json language plpgsql security definer set search_path = public as $$
declare listed boolean; ok boolean; pk int := 0;
begin
  listed := auth.uid() is not null and exists (select 1 from public.platform_admins where user_id = auth.uid())
            and not exists (select 1 from public.members where user_id = auth.uid());
  ok := listed and public.is_platform_admin();
  if listed then select count(*) into pk from public.admin_passkeys where user_id = auth.uid(); end if;
  if ok then perform public._admin_log('session', null); end if;
  return json_build_object('listed', listed, 'mfa', ok, 'passkeys', pk);
end $$;

-- بعد الدخول بـ Face ID: الجلسة الجديدة بتاخد "تذكرة" لمرة وحدة (دقيقتين) وبتنفتح اللوحة إلها
create or replace function public.admin_claim_unlock(p_grant uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare sid uuid;
begin
  if auth.uid() is null then return false; end if;
  begin sid := (auth.jwt()->>'session_id')::uuid; exception when others then return false; end;
  if sid is null then return false; end if;
  update public.admin_pk_grants set used = true
   where id = p_grant and user_id = auth.uid() and not used and created_at > now() - interval '2 minutes';
  if not found then return false; end if;
  if not exists (select 1 from public.platform_admins where user_id = auth.uid())
     or exists (select 1 from public.members where user_id = auth.uid()) then return false; end if;
  insert into public.admin_unlocks(session_id, user_id, via, expires_at) values (sid, auth.uid(), 'passkey', now() + interval '8 hours')
    on conflict (session_id) do update set expires_at = excluded.expires_at, user_id = excluded.user_id;
  delete from public.admin_unlocks where expires_at < now() - interval '1 day';
  delete from public.admin_pk_grants where created_at < now() - interval '1 day';
  perform public._admin_log('passkey_login', null);
  return true;
end $$;

-- قائمة أجهزة Face ID وحذف جهاز (إذا ضاع التلفون)
create or replace function public.admin_passkeys_list()
returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_platform_admin() then raise exception 'forbidden'; end if;
  return (select coalesce(json_agg(json_build_object('id', id, 'device', device, 'created_at', created_at, 'last_used_at', last_used_at) order by created_at), '[]'::json)
            from public.admin_passkeys where user_id = auth.uid());
end $$;
create or replace function public.admin_passkey_remove(p_id text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if not public.is_platform_admin() then raise exception 'forbidden'; end if;
  delete from public.admin_passkeys where id = p_id and user_id = auth.uid();
  if found then perform public._admin_log('passkey_remove', left(p_id, 40)); end if;
  return found;
end $$;

revoke all on function public.admin_claim_unlock(uuid)   from public, anon;
revoke all on function public.admin_passkeys_list()      from public, anon;
revoke all on function public.admin_passkey_remove(text) from public, anon;
grant execute on function public.admin_claim_unlock(uuid)   to authenticated;
grant execute on function public.admin_passkeys_list()      to authenticated;
grant execute on function public.admin_passkey_remove(text) to authenticated;
grant execute on function public.admin_whoami()             to authenticated;
grant execute on function public.is_platform_admin()        to authenticated;

-- سجل الإدارة بيعرض العمليات الجديدة
notify pgrst, 'reload schema';
select 'v36 تمام' as done;
