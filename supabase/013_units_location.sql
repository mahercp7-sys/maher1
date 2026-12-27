-- وحدات كل نموذج (مثلاً 4 أدوار أرضية بنفس التصميم) وحالة كل وحدة + موقع العقار على الخريطة
alter table public.properties add column if not exists units jsonb not null default '[]'::jsonb;
alter table public.properties add column if not exists location text not null default '';

-- الأرضي والأول والملحق: 4 وحدات لكل نموذج، كلها متاحة
update public.properties
set units = '[{"label":"وحدة 1","status":"متاح"},{"label":"وحدة 2","status":"متاح"},{"label":"وحدة 3","status":"متاح"},{"label":"وحدة 4","status":"متاح"}]'::jsonb
where slug in ('ground-floor-jeddah-600k','first-floor-jeddah-570k','annex-jeddah') and units = '[]'::jsonb;

select slug, jsonb_array_length(units) n from public.properties order by id;
