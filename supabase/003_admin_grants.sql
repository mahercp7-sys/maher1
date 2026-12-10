-- صلاحيات لوحة التحكم (المفتاح السري) للإضافة والتعديل والحذف
grant all on public.properties to service_role;
grant usage, select on all sequences in schema public to service_role;

-- معرض الصور (لو ما شغلت 002 قبل)
alter table public.properties
  add column if not exists images text[] not null default '{}';
