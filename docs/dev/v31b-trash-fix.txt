-- =====================================================================
-- دفتر v31b: تصليح سلة المحذوفات
-- المشكلة: جدول records_history انعمل أول مرة بـ v15 (عمود id، بدون restored_at)،
-- فلما شغّلنا v28 الجدول ما انعمل من جديد، و«سلة المحذوفات» بتعطي خطأ (column h.hid does not exist).
-- كمان في trigger قديم من v15 (records_history) بيسجّل كل حذف مرتين مع trigger v28.
-- آمن تشغّله أكثر من مرة.
-- =====================================================================
do $$
begin
  if not exists (select 1 from information_schema.columns
                 where table_schema = 'public' and table_name = 'records_history' and column_name = 'hid') then
    alter table public.records_history rename column id to hid;
  end if;
end $$;
alter table public.records_history add column if not exists restored_at timestamptz;

-- trigger v15 المكرر (v28 عنده records_hist_trg اللي بيعمل نفس الشغل)
drop trigger if exists records_history on public.records;

-- تنظيف النسخ المكررة اللي انعملت قبل التصليح (نفس السجل بنفس اللحظة)
delete from public.records_history a
 using public.records_history b
 where a.hid > b.hid and a.company_id = b.company_id and a.col = b.col and a.rec_id = b.rec_id
   and a.op = b.op and a.at = b.at and a.data = b.data;

-- فحص: لازم يطلع hid و restored_at
select column_name from information_schema.columns
 where table_schema = 'public' and table_name = 'records_history' and column_name in ('hid','restored_at');

-- =====================================================================
-- حماية من تعبئة قاعدة البيانات: أي سجل لحاله ما بيزيد عن 100KB
-- (أكبر فاتورة عادية أقل من 20KB؛ الصور بتنحفظ بالملفات مش بالسجلات)
-- بدونها حساب واحد مخرّب بيقدر يعبّي مساحة المشروع كلها ويوقف دفتر للكل.
-- =====================================================================
create or replace function public.records_guard()
returns trigger language plpgsql set search_path = public as $$
begin
  if pg_column_size(new.data) > 102400 then
    raise exception 'record too large' using errcode = 'P0001';
  end if;
  if tg_op = 'INSERT' then
    new.created_at := now();
    if (select count(*) from public.records where company_id = new.company_id) >= 50000 then
      raise exception 'record limit reached';
    end if;
    if (select count(*) from public.records where company_id = new.company_id and created_at > now() - interval '1 hour') >= 2000 then
      raise exception 'record limit reached (too fast)';
    end if;
  else
    new.company_id := old.company_id;
    new.created_at := old.created_at;
  end if;
  new.updated_at := now();
  return new;
end $$;

-- =====================================================================
-- مساحة الملفات: كانت 1 جيجا لكل شركة، وهي نفس مساحة المشروع المجانية كلها.
-- هلّق 150 ميجا و 1500 ملف لكل شركة (بتكفي آلاف صور الفواتير). بتتغيّر بعدين إذا كبر المشروع.
-- =====================================================================
create or replace function public.files_room()
returns boolean language sql stable security definer set search_path = public, storage as $$
  select count(*) < 1500 and coalesce(sum((metadata->>'size')::bigint), 0) < 157286400
  from storage.objects
  where bucket_id = 'files' and (storage.foldername(name))[1] = public.my_company()::text
$$;
revoke all on function public.files_room() from public, anon;
grant execute on function public.files_room() to authenticated;
