-- =====================================================================
-- دفتر v32: صلاحيات بالأقسام
-- كل شخص بالشركة إله مستوى لكل قسم: 0 ما بيشوف · 1 بيشوف · 2 بيضيف ويعدّل · 3 كمان بيحذف
-- وممكن نحصره بمشاريع/فروع معيّنة. الحماية هون بقاعدة البيانات نفسها، مش بس بالشاشة.
-- الحسابات القديمة (مدير، محاسب، كاشير، مشاهد) بتضل شغّالة بقوالب جاهزة.
-- يعتمد على v31 و v31b. آمن تشغّله أكثر من مرة.
-- =====================================================================

-- ---------- 1) الأعمدة الجديدة ----------
alter table public.members add column if not exists perms jsonb;
alter table public.members add column if not exists units text[];
alter table public.members add column if not exists title text;
alter table public.members drop constraint if exists members_role_check;
alter table public.members add constraint members_role_check
  check (role in ('owner','member','manager','accountant','cashier','viewer','custom'));

alter table public.company_invites add column if not exists perms jsonb;
alter table public.company_invites add column if not exists units text[];
alter table public.company_invites add column if not exists title text;
alter table public.company_invites drop constraint if exists company_invites_role_check;
alter table public.company_invites add constraint company_invites_role_check
  check (role in ('member','accountant','viewer','custom'));

-- أنواع السجلات الجديدة: أسعار الصرف وخطوط السير والزيارات وتحميل السيارة
alter table public.records drop constraint if exists records_col_check;
alter table public.records add constraint records_col_check
  check (col in ('units','staff','attendance','payments','expenses','income','shifts',
                 'parties','items','invoices','vouchers','cheques',
                 'stores','stockmoves','journals','accounts','leaves','recurring','appointments','assets',
                 'rates','routes','visits','vanloads'));

-- ---------- 2) الأقسام ----------
-- sales مبيعات · purchases مشتريات · money مصاريف ودخل · cash صندوق وبنوك وشيكات وقيود · stock مخزون
-- pos نقطة بيع · hr موظفين ورواتب · attend دوام · units مشاريع وفروع · reports تقارير وأرباح
-- tax ضريبة وجو فوترة · assets أصول · settings إعدادات وفريق
create or replace function public._perm_sections()
returns text[] language sql immutable as $$
  select array['sales','purchases','money','cash','stock','pos','hr','attend','units','reports','tax','assets','settings']
$$;

-- تنظيف أي صلاحيات جاية من التطبيق: بس الأقسام المعروفة، وأرقام 0..3
create or replace function public._perm_clean(p jsonb)
returns jsonb language sql immutable as $$
  select coalesce(jsonb_object_agg(s, least(3, greatest(0, coalesce((p->>s)::int, 0)))), '{}'::jsonb)
  from unnest(public._perm_sections()) s
  where p is not null and jsonb_typeof(p) = 'object' and (p->>s) ~ '^[0-3]$'
$$;

-- القوالب الجاهزة للأدوار القديمة
create or replace function public._perm_default(p_role text)
returns jsonb language sql immutable as $$
  select case
    when p_role in ('member','manager','accountant') then
      (select jsonb_object_agg(s, case when s = 'settings' then 0 else 3 end) from unnest(public._perm_sections()) s)
    when p_role = 'cashier' then
      '{"pos":2,"sales":2,"stock":1}'::jsonb
    when p_role = 'viewer' then
      (select jsonb_object_agg(s, case when s in ('settings','hr','attend') then 0 else 1 end) from unnest(public._perm_sections()) s)
    else '{}'::jsonb end
$$;

-- صلاحياتي (بتنحسب مرة وحدة بكل طلب)
create or replace function public.my_perm_ctx()
returns jsonb language sql stable security definer set search_path = public as $$
  select case
    when m.user_id is null then jsonb_build_object('o', false, 'p', '{}'::jsonb, 'u', null)
    when m.role = 'owner' then jsonb_build_object('o', true, 'p', '{}'::jsonb, 'u', null)
    else jsonb_build_object('o', false,
      'p', case when m.role = 'custom' then coalesce(m.perms, '{}'::jsonb) else public._perm_default(m.role) end,
      'u', case when m.units is null or cardinality(m.units) = 0 then null else to_jsonb(m.units) end)
  end
  from (select 1) one left join public.members m on m.user_id = auth.uid()
$$;
revoke all on function public.my_perm_ctx() from public, anon;
grant execute on function public.my_perm_ctx() to authenticated;

create or replace function public._lv(ctx jsonb, s text)
returns int language sql immutable as $$
  select case when (ctx->>'o')::boolean then 3 else coalesce((ctx->'p'->>s)::int, 0) end
$$;

-- مستواي بقسم معيّن (للتطبيق ولدوال السيرفر)
create or replace function public.my_perm(p_sec text)
returns int language sql stable security definer set search_path = public as $$
  select public._lv(public.my_perm_ctx(), p_sec)
$$;
revoke all on function public.my_perm(text) from public, anon;
grant execute on function public.my_perm(text) to authenticated;

-- القلب: هل بقدر أعمل هالشي على هالسجل؟ need: 1 قراءة · 2 إضافة/تعديل · 3 حذف
create or replace function public._sec_ok(ctx jsonb, p_col text, p_id text, p_data jsonb, need int)
returns boolean language plpgsql immutable as $$
declare
  t text := coalesce(p_data->>'type', '');
  w text[];     -- أقسام بتعطي الكتابة/الحذف
  r text[];     -- أقسام زيادة بتعطي القراءة بس
  s text;
  u jsonb := ctx->'u';
begin
  if ctx is null then return false; end if;
  -- حصر بمشاريع معيّنة
  if u is not null and jsonb_typeof(u) = 'array' and not (ctx->>'o')::boolean then
    if p_col = 'units' then
      if not (u ? p_id) then return false; end if;
    elsif p_col in ('parties','items','stores','rates','stockmoves') then
      -- بيانات مشتركة (زباين، أصناف، مستودعات، أسعار): بدون مشروع مسموحة، وإذا إلها مشروع لازم يكون من مشاريعه
      if coalesce(p_data->>'unitId', '') <> '' and not (u ? (p_data->>'unitId')) then return false; end if;
    else
      -- كل شي ثاني لازم يكون على واحد من مشاريعه (ما بيشوف ولا بيسجّل شي عام للشركة)
      if not (u ? coalesce(p_data->>'unitId', '')) then return false; end if;
    end if;
  end if;
  if (ctx->>'o')::boolean then return true; end if;

  case p_col
    when 'invoices' then
      if t in ('purchase','purchaseReturn','po') then w := array['purchases']; r := array['reports','cash'];
      elsif t in ('sale','saleReturn','') then w := array['sales','pos']; r := array['reports','tax','cash'];
      else w := array['sales']; r := array['reports','pos']; end if;
    when 'vouchers'     then w := array['sales','purchases','cash','pos']; r := array['reports'];
    when 'cheques'      then w := array['cash','sales','purchases']; r := array['reports'];
    when 'parties'      then w := array['sales','purchases','pos']; r := array['cash','reports','tax'];
    when 'items'        then if need >= 3 then w := array['stock','purchases']; else w := array['stock','purchases','sales','pos']; end if; r := array['reports'];
    when 'stores'       then w := array['stock']; r := array['sales','purchases','pos','reports'];
    when 'stockmoves'   then w := array['stock','sales','purchases','pos']; r := array['reports'];
    when 'expenses'     then w := array['money']; r := array['reports','cash'];
    when 'income'       then w := array['money']; r := array['reports','cash'];
    when 'recurring'    then w := array['money']; r := array['reports'];
    when 'shifts'       then w := array['money']; r := array['reports'];
    when 'journals'     then w := array['cash']; r := array['reports'];
    when 'accounts'     then w := array['cash']; r := array['reports'];
    when 'staff'        then w := array['hr']; r := array['attend'];
    when 'payments'     then w := array['hr']; r := array[]::text[];
    when 'leaves'       then w := array['hr','attend']; r := array[]::text[];
    when 'attendance'   then w := array['attend','hr']; r := array[]::text[];
    when 'appointments' then w := array['sales','pos']; r := array['reports'];
    when 'assets'       then w := array['assets']; r := array['reports','cash'];
    when 'routes'       then w := array['sales']; r := array['reports','stock'];
    when 'visits'       then w := array['sales']; r := array['reports'];
    when 'vanloads'     then w := array['stock','sales']; r := array['reports'];
    when 'rates'        then w := array['money','sales','purchases','cash']; r := array['reports','pos','stock'];
    when 'units' then
      if need = 1 then
        -- الكل بيشوف أسماء المشاريع (عشان الشاشات)، إذا إله أي قسم
        return coalesce((select bool_or(coalesce((ctx->'p'->>x)::int, 0) >= 1) from unnest(public._perm_sections()) x), false);
      end if;
      -- إضافة تصنيف مصاريف/دخل جديد بتعدّل المشروع، فـ«المصاريف والدخل» بتقدر تعدّل (بس الحذف للمشاريع)
      if need >= 3 then w := array['units']; else w := array['units','money']; end if;
      r := array[]::text[];
    else
      w := array['settings']; r := array[]::text[];
  end case;

  foreach s in array w loop
    if coalesce((ctx->'p'->>s)::int, 0) >= need then
      -- نقطة البيع: بس فواتير البيع والمرتجع
      if s = 'pos' and p_col = 'invoices' and t not in ('sale','saleReturn','') then continue; end if;
      return true;
    end if;
  end loop;
  if need = 1 then
    foreach s in array r loop
      if coalesce((ctx->'p'->>s)::int, 0) >= 1 then return true; end if;
    end loop;
  end if;
  return false;
end $$;

revoke all on function public._sec_ok(jsonb, text, text, jsonb, int) from public, anon;
grant execute on function public._sec_ok(jsonb, text, text, jsonb, int) to authenticated;

-- ---------- 3) قواعد الجدول ----------
drop policy if exists records_select on public.records;
drop policy if exists records_insert on public.records;
drop policy if exists records_update on public.records;
drop policy if exists records_delete on public.records;
create policy records_select on public.records for select to authenticated
  using (company_id = (select public.my_company()) and public._sec_ok((select public.my_perm_ctx()), col, id, data, 1));
create policy records_insert on public.records for insert to authenticated
  with check (company_id = (select public.my_company()) and public._sec_ok((select public.my_perm_ctx()), col, id, data, 2));
create policy records_update on public.records for update to authenticated
  using (company_id = (select public.my_company()) and public._sec_ok((select public.my_perm_ctx()), col, id, data, 2))
  with check (company_id = (select public.my_company()) and public._sec_ok((select public.my_perm_ctx()), col, id, data, 2));
create policy records_delete on public.records for delete to authenticated
  using (company_id = (select public.my_company()) and public._sec_ok((select public.my_perm_ctx()), col, id, data, 3));

-- الدوال القديمة (لأي كود لسا بيستعملها)
create or replace function public.can_write(p_col text)
returns boolean language sql stable security definer set search_path = public as $$
  select public._sec_ok(public.my_perm_ctx(), p_col, '', '{}'::jsonb, 2)
$$;
create or replace function public.can_delete()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from unnest(public._perm_sections()) s where public._lv(public.my_perm_ctx(), s) >= 3)
$$;

-- ---------- 4) إدارة الفريق (صاحب الشركة بس) ----------
create or replace function public.company_members()
returns json language plpgsql stable security definer set search_path = public, auth as $$
begin
  if not public._is_owner() then raise exception 'only owner'; end if;
  return (select coalesce(json_agg(x order by (x.role = 'owner') desc, x.created_at), '[]'::json) from (
    select m.user_id, m.role, m.created_at, m.title, m.units,
           case when m.role = 'custom' then m.perms when m.role = 'owner' then null else public._perm_default(m.role) end as perms,
           u.email, u.last_sign_in_at
      from public.members m join auth.users u on u.id = m.user_id where m.company_id = public.my_company()) x);
end $$;

create or replace function public._units_clean(p_units text[])
returns text[] language sql stable security definer set search_path = public as $$
  select case when p_units is null or cardinality(p_units) = 0 then null else
    coalesce((select array_agg(distinct x) from unnest(p_units) x
      where exists (select 1 from public.records r where r.company_id = public.my_company() and r.col = 'units' and r.id = x)), array['-none-']) end
$$;

create or replace function public.set_member_perms(p_user uuid, p_perms jsonb, p_units text[] default null, p_title text default null)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if not public._is_owner() then raise exception 'only owner'; end if;
  update public.members
     set role = 'custom', perms = public._perm_clean(p_perms) - 'settings', units = public._units_clean(p_units),
         title = nullif(left(trim(coalesce(p_title, '')), 40), '')
   where user_id = p_user and company_id = public.my_company() and role <> 'owner';
  return found;
end $$;
revoke all on function public.set_member_perms(uuid, jsonb, text[], text) from public, anon;
grant execute on function public.set_member_perms(uuid, jsonb, text[], text) to authenticated;
-- ملاحظة: «الإعدادات والفريق» بتضل لصاحب الشركة بس (ما بننقلها لحدا عشان ما حدا يقدر يشيله)

-- دعوة بصلاحيات جاهزة
create or replace function public.create_invite_perms(p_perms jsonb, p_units text[] default null, p_title text default null)
returns json language plpgsql security definer set search_path = public as $$
declare j json;
begin
  j := public.create_invite();
  update public.company_invites
     set role = 'custom', perms = public._perm_clean(p_perms) - 'settings', units = public._units_clean(p_units),
         title = nullif(left(trim(coalesce(p_title, '')), 40), '')
   where code = j->>'code' and company_id = public.my_company();
  return (j::jsonb || jsonb_build_object('title', nullif(left(trim(coalesce(p_title, '')), 40), '')))::json;
end $$;
revoke all on function public.create_invite_perms(jsonb, text[], text) from public, anon;
grant execute on function public.create_invite_perms(jsonb, text[], text) to authenticated;

create or replace function public.join_company(p_code text)
returns uuid language plpgsql security definer set search_path = public as $$
declare inv public.company_invites; v text := upper(regexp_replace(coalesce(p_code,''), '[^A-Za-z0-9]', '', 'g'));
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if exists (select 1 from public.members where user_id = auth.uid()) then raise exception 'already in a company'; end if;
  select * into inv from public.company_invites where code = v for update;
  if inv.code is null or inv.expires_at < now() or inv.uses >= inv.max_uses then raise exception 'invalid invite'; end if;
  if inv.role = 'custom' then
    insert into public.members(user_id, company_id, role, perms, units, title)
      values (auth.uid(), inv.company_id, 'custom', coalesce(inv.perms, '{}'::jsonb), inv.units, inv.title);
  else
    insert into public.members(user_id, company_id, role) values (auth.uid(), inv.company_id, 'member');
  end if;
  update public.company_invites set uses = uses + 1 where code = v;   -- trigger v31 بيعطي دور المحاسب/المشاهد
  return inv.company_id;
end $$;

-- ---------- 5) سلة المحذوفات حسب الصلاحية ----------
create or replace function public.trash_list(p_limit int default 200)
returns json language plpgsql stable security definer set search_path = public, auth as $$
declare ctx jsonb := public.my_perm_ctx();
begin
  if not public.can_delete() then raise exception 'no permission'; end if;
  return (select coalesce(json_agg(x order by x.at desc), '[]'::json) from (
    select h.hid, h.col, h.rec_id, h.data, h.at, u.email
      from public.records_history h left join auth.users u on u.id = h.user_id
     where h.company_id = public.my_company() and h.op = 'DELETE' and h.restored_at is null
       and h.at > now() - interval '30 days'
       and public._sec_ok(ctx, h.col, h.rec_id, h.data, 3)
       and not exists (select 1 from public.records r where r.company_id = h.company_id and r.col = h.col and r.id = h.rec_id)
     order by h.at desc limit least(greatest(p_limit, 1), 500)) x);
end $$;

create or replace function public.trash_restore(p_hid bigint)
returns json language plpgsql security definer set search_path = public as $$
declare h public.records_history;
begin
  select * into h from public.records_history
   where hid = p_hid and company_id = public.my_company() and op = 'DELETE' and restored_at is null;
  if not found then raise exception 'not found'; end if;
  if not public._sec_ok(public.my_perm_ctx(), h.col, h.rec_id, h.data, 3) then raise exception 'no permission'; end if;
  insert into public.records(company_id, col, id, data) values (h.company_id, h.col, h.rec_id, h.data)
    on conflict (company_id, col, id) do nothing;
  update public.records_history set restored_at = now() where hid = p_hid;
  return json_build_object('col', h.col, 'id', h.rec_id, 'data', h.data);
end $$;

-- ---------- 6) إشعارات الصبح والمسا فيها أرقام الشركة: بس لصاحب الشركة واللي إله «التقارير» ----------
create or replace function public.push_subscribe(p_endpoint text, p_p256dh text, p_auth text, p_lang text default 'ar',
  p_morning boolean default true, p_evening boolean default true, p_news boolean default true)
returns boolean language plpgsql security definer set search_path = public as $$
declare rep boolean := public.my_perm('reports') >= 1;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if p_endpoint is null or char_length(p_endpoint) > 800 or not public._push_host_ok(p_endpoint) then raise exception 'bad endpoint'; end if;
  if p_p256dh !~ '^[A-Za-z0-9_-]{80,100}$' or p_auth !~ '^[A-Za-z0-9_-]{16,32}$' then raise exception 'bad keys'; end if;
  if (select count(*) from public.push_subs where user_id = auth.uid() and endpoint <> p_endpoint) >= 10 then
    delete from public.push_subs where id = (select id from public.push_subs where user_id = auth.uid() order by created_at limit 1);
  end if;
  insert into public.push_subs(user_id, company_id, endpoint, p256dh, auth, lang, morning, evening, news)
  values (auth.uid(), public.my_company(), p_endpoint, p_p256dh, p_auth, case when p_lang = 'en' then 'en' else 'ar' end,
          rep and coalesce(p_morning,true), rep and coalesce(p_evening,true), coalesce(p_news,true))
  on conflict (endpoint) do update set user_id = excluded.user_id, company_id = excluded.company_id, p256dh = excluded.p256dh, auth = excluded.auth,
          lang = excluded.lang, morning = excluded.morning, evening = excluded.evening, news = excluded.news, fails = 0;
  return true;
end $$;
-- لما تتغيّر صلاحيات حدا (أو ينشال)، بنطفي ملخصات الشركة عنه إذا ما إله تقارير
create or replace function public._members_push_sync()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'DELETE' then
    update public.push_subs set morning = false, evening = false, company_id = null where user_id = old.user_id;
    return old;
  end if;
  if new.role <> 'owner' and coalesce(((case when new.role = 'custom' then coalesce(new.perms,'{}'::jsonb) else public._perm_default(new.role) end)->>'reports')::int, 0) < 1 then
    update public.push_subs set morning = false, evening = false where user_id = new.user_id;
  end if;
  return new;
end $$;
drop trigger if exists members_push_sync on public.members;
create trigger members_push_sync after insert or update of role, perms or delete on public.members
  for each row execute function public._members_push_sync();
revoke all on function public._members_push_sync() from public, anon, authenticated;
-- تطبيق القاعدة على الموجودين هلّق (الكاشير مثلاً)
update public.push_subs s set morning = false, evening = false
  from public.members m
 where m.user_id = s.user_id and m.role <> 'owner'
   and coalesce(((case when m.role = 'custom' then coalesce(m.perms,'{}'::jsonb) else public._perm_default(m.role) end)->>'reports')::int, 0) < 1
   and (s.morning or s.evening);

-- ---------- 7) فحص سريع ----------
select 'v32 perms ok' as status, count(*) as members from public.members;
