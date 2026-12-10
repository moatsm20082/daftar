-- =====================================================================
-- دفتر v38: تتبع الشوفيرية والمندوبين وقت المشوار
-- صاحب الشغل بيفعّل التتبع لموظف معيّن (staff.track = true).
-- الموظف بيفتح رابط «دوامي» تبعه (/w/#token) وبيكبس «ابدأ المشوار»: موقعه بينبعت كل ٣٠ ثانية تقريباً لحد ما يكبس «خلّصت».
-- صاحب الشغل (أو اللي إله صلاحية الدوام) بيشوف آخر مكان وكل مسار اليوم على الخريطة.
-- المسارات بتنمسح بعد ٣٠ يوم. ما في تتبع إلا وقت مشوار شغّال.
-- يعتمد على v31 (رابط الدوام) و v32 (الصلاحيات). آمن تشغّله أكثر من مرة.
-- =====================================================================

create table if not exists public.track_trips (
  id          uuid primary key default gen_random_uuid(),
  company_id  uuid not null references public.companies(id) on delete cascade,
  staff_id    text not null,
  started_at  timestamptz not null default now(),
  ended_at    timestamptz,
  last_at     timestamptz,
  points      int not null default 0,
  km          numeric(10,3) not null default 0
);
create index if not exists track_trips_company_idx on public.track_trips(company_id, started_at desc);
create index if not exists track_trips_staff_idx on public.track_trips(company_id, staff_id, started_at desc);

create table if not exists public.track_points (
  id          bigint generated always as identity primary key,
  trip_id     uuid not null references public.track_trips(id) on delete cascade,
  company_id  uuid not null references public.companies(id) on delete cascade,
  staff_id    text not null,
  lat         double precision not null check (lat between -90 and 90),
  lng         double precision not null check (lng between -180 and 180),
  acc         real,
  spd         real,
  at          timestamptz not null default now()
);
create index if not exists track_points_trip_idx on public.track_points(trip_id, at);
create index if not exists track_points_company_idx on public.track_points(company_id, at);

-- القراءة بس لأهل الشركة اللي إلهم صلاحية الدوام أو الموظفين. الكتابة بس من خلال الدوال تحت.
alter table public.track_trips enable row level security;
alter table public.track_points enable row level security;
drop policy if exists track_trips_read on public.track_trips;
create policy track_trips_read on public.track_trips for select to authenticated
  using (company_id = public.my_company() and greatest(public.my_perm('attend'), public.my_perm('hr')) >= 1);
drop policy if exists track_points_read on public.track_points;
create policy track_points_read on public.track_points for select to authenticated
  using (company_id = public.my_company() and greatest(public.my_perm('attend'), public.my_perm('hr')) >= 1);
revoke all on public.track_trips, public.track_points from anon;
grant select on public.track_trips, public.track_points to authenticated;

-- مسافة بالكيلومتر بين نقطتين
create or replace function public._km(a_lat double precision, a_lng double precision, b_lat double precision, b_lng double precision)
returns double precision language sql immutable as $$
  select 6371.0 * 2 * asin(sqrt(power(sin(radians(b_lat - a_lat) / 2), 2)
       + cos(radians(a_lat)) * cos(radians(b_lat)) * power(sin(radians(b_lng - a_lng) / 2), 2)))
$$;

-- الموظف من الرابط، بس إذا التتبع مفعّل إله
create or replace function public._track_staff(p_token text)
returns public.records language sql stable security definer set search_path = public as $$
  select s.* from public._punch_staff(p_token) s where coalesce((s.data->>'track')::boolean, false)
$$;

-- المشوار الشغّال (اللي ما انسكّر، وآخر نقطة فيه من أقل من ٣ ساعات)
create or replace function public._track_open(p_company uuid, p_staff text)
returns public.track_trips language sql stable security definer set search_path = public as $$
  select * from public.track_trips
   where company_id = p_company and staff_id = p_staff and ended_at is null
     and coalesce(last_at, started_at) > now() - interval '3 hours'
   order by started_at desc limit 1
$$;

-- صفحة «دوامي»: هل التتبع مفعّل، وفي مشوار شغّال؟
create or replace function public.staff_track_state(p_token text)
returns json language plpgsql stable security definer set search_path = public as $$
declare s public.records; tr public.track_trips;
begin
  s := public._track_staff(p_token);
  if s.id is null then return json_build_object('enabled', false); end if;
  tr := public._track_open(s.company_id, s.id);
  return json_build_object('enabled', true,
    'trip', case when tr.id is null then null else json_build_object('id', tr.id, 'started_at', tr.started_at, 'points', tr.points, 'km', tr.km) end);
end $$;

create or replace function public.staff_track_start(p_token text)
returns json language plpgsql security definer set search_path = public as $$
declare s public.records; tr public.track_trips;
begin
  s := public._track_staff(p_token);
  if s.id is null then raise exception 'tracking_off'; end if;
  tr := public._track_open(s.company_id, s.id);
  if tr.id is null then
    -- سكّر أي مشوار قديم نسي يسكّره، ونظّف اللي أقدم من ٣٠ يوم
    update public.track_trips set ended_at = coalesce(last_at, started_at)
     where company_id = s.company_id and staff_id = s.id and ended_at is null;
    delete from public.track_trips where company_id = s.company_id and started_at < now() - interval '30 days';
    insert into public.track_trips(company_id, staff_id) values (s.company_id, s.id) returning * into tr;
  end if;
  return json_build_object('id', tr.id, 'started_at', tr.started_at, 'points', tr.points, 'km', tr.km);
end $$;

create or replace function public.staff_track_point(p_token text, p_trip uuid, p_lat double precision, p_lng double precision,
                                                    p_acc double precision default null, p_spd double precision default null)
returns json language plpgsql security definer set search_path = public as $$
declare s public.records; tr public.track_trips; lp public.track_points; d double precision := 0; secs double precision;
begin
  s := public._track_staff(p_token);
  if s.id is null then raise exception 'tracking_off'; end if;
  select * into tr from public.track_trips where id = p_trip and company_id = s.company_id and staff_id = s.id;
  if tr.id is null or tr.ended_at is not null then raise exception 'trip_closed'; end if;
  if p_lat is null or p_lng is null or p_lat not between -90 and 90 or p_lng not between -180 and 180 then raise exception 'bad point'; end if;
  -- نقطة مش دقيقة كفاية (أكثر من ٣٠٠ متر خطأ): بنتجاهلها
  if p_acc is not null and p_acc > 300 then return json_build_object('ok', true, 'skipped', 'acc', 'points', tr.points, 'km', tr.km); end if;
  -- مش أكثر من نقطة كل ١٠ ثواني
  if tr.last_at is not null and tr.last_at > now() - interval '10 seconds' then
    return json_build_object('ok', true, 'skipped', 'rate', 'points', tr.points, 'km', tr.km);
  end if;
  select * into lp from public.track_points where trip_id = tr.id order by at desc limit 1;
  if lp.id is not null then
    d := public._km(lp.lat, lp.lng, p_lat, p_lng);
    secs := greatest(extract(epoch from now() - lp.at), 1);
    -- قفزة مستحيلة (أسرع من ٢٠٠ كم/ساعة): بنحفظ النقطة بس ما بنحسب المسافة
    if d / secs * 3600 > 200 then d := 0; end if;
    -- حركة أقل من ١٥ متر: واقف، ما بنزيد المسافة
    if d < 0.015 then d := 0; end if;
  end if;
  insert into public.track_points(trip_id, company_id, staff_id, lat, lng, acc, spd)
    values (tr.id, s.company_id, s.id, round(p_lat::numeric, 6), round(p_lng::numeric, 6),
            case when p_acc is null then null else round(p_acc::numeric) end,
            case when p_spd is null or p_spd < 0 then null else round(p_spd::numeric, 1) end);
  update public.track_trips set last_at = now(), points = points + 1, km = km + d where id = tr.id returning * into tr;
  return json_build_object('ok', true, 'points', tr.points, 'km', tr.km);
end $$;

create or replace function public.staff_track_stop(p_token text, p_trip uuid)
returns json language plpgsql security definer set search_path = public as $$
declare s public.records; tr public.track_trips;
begin
  s := public._punch_staff(p_token);
  if s.id is null then raise exception 'bad link'; end if;
  update public.track_trips set ended_at = now()
   where id = p_trip and company_id = s.company_id and staff_id = s.id and ended_at is null returning * into tr;
  return json_build_object('ok', true, 'points', coalesce(tr.points, 0), 'km', coalesce(tr.km, 0));
end $$;

-- منطقة الوقت تبع الشركة (نفس قاعدة _co_now)
create or replace function public._co_tz(p_company uuid)
returns text language sql stable security definer set search_path = public as $$
  select case when (select settings->>'currency' from public.companies where id = p_company) in ('AED', 'OMR') then 'Asia/Dubai' else 'Asia/Amman' end
$$;

-- لصاحب الشغل: آخر مكان لكل موظف عليه تتبع، ومشاوير يوم معيّن
create or replace function public.track_live(p_day date default null)
returns json language plpgsql stable security definer set search_path = public as $$
declare co uuid := public.my_company(); d date; tz text;
begin
  if co is null or greatest(public.my_perm('attend'), public.my_perm('hr')) < 1 then raise exception 'not allowed'; end if;
  tz := public._co_tz(co);
  d := coalesce(p_day, (now() at time zone tz)::date);
  return json_build_object('day', d, 'trips', coalesce((
    select json_agg(x order by x.started_at desc) from (
      select t.id, t.staff_id, t.started_at, t.ended_at, t.last_at, t.points, t.km,
             (t.ended_at is null and coalesce(t.last_at, t.started_at) > now() - interval '3 hours') as live,
             (select json_build_object('lat', p.lat, 'lng', p.lng, 'acc', p.acc, 'spd', p.spd, 'at', p.at)
                from public.track_points p where p.trip_id = t.id order by p.at desc limit 1) as last
        from public.track_trips t
       where t.company_id = co
         and ((t.started_at at time zone tz)::date = d
              or (t.ended_at is null and coalesce(t.last_at, t.started_at) > now() - interval '3 hours'))
       limit 300) x), '[]'::json));
end $$;

create or replace function public.track_route(p_trip uuid)
returns json language plpgsql stable security definer set search_path = public as $$
declare co uuid := public.my_company();
begin
  if co is null or greatest(public.my_perm('attend'), public.my_perm('hr')) < 1 then raise exception 'not allowed'; end if;
  if not exists (select 1 from public.track_trips where id = p_trip and company_id = co) then raise exception 'not found'; end if;
  return coalesce((select json_agg(json_build_array(p.lat, p.lng, extract(epoch from p.at)::bigint) order by p.at)
                     from (select * from public.track_points where trip_id = p_trip order by at limit 6000) p), '[]'::json);
end $$;

revoke all on function public._km(double precision, double precision, double precision, double precision) from public, anon, authenticated;
revoke all on function public._track_staff(text) from public, anon, authenticated;
revoke all on function public._track_open(uuid, text) from public, anon, authenticated;
revoke all on function public._co_tz(uuid) from public, anon, authenticated;
revoke all on function public.staff_track_state(text) from public;
revoke all on function public.staff_track_start(text) from public;
revoke all on function public.staff_track_point(text, uuid, double precision, double precision, double precision, double precision) from public;
revoke all on function public.staff_track_stop(text, uuid) from public;
revoke all on function public.track_live(date) from public, anon;
revoke all on function public.track_route(uuid) from public, anon;
grant execute on function public.staff_track_state(text) to anon, authenticated;
grant execute on function public.staff_track_start(text) to anon, authenticated;
grant execute on function public.staff_track_point(text, uuid, double precision, double precision, double precision, double precision) to anon, authenticated;
grant execute on function public.staff_track_stop(text, uuid) to anon, authenticated;
grant execute on function public.track_live(date) to authenticated;
grant execute on function public.track_route(uuid) to authenticated;

notify pgrst, 'reload schema';
