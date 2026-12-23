-- أنواع جديدة (دور أرضي، دور أول، دور ثاني، ملحق، عمارة) + المساحة والحي اختيارية
alter table public.properties drop constraint if exists properties_type_check;
alter table public.properties add constraint properties_type_check
  check (type in ('فيلا','شقة','دور','دور أرضي','دور أول','دور ثاني','ملحق','عمارة','أرض','مكتب','محل'));

alter table public.properties alter column area drop not null;
alter table public.properties drop constraint if exists properties_area_check;
alter table public.properties add constraint properties_area_check check (area is null or area > 0);

alter table public.properties alter column district set default '';
alter table public.properties alter column city set default 'جدة';
