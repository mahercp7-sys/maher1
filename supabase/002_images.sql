-- إضافة معرض الصور لجدول العقارات (شغّله مرة وحدة في SQL Editor)
alter table public.properties
  add column if not exists images text[] not null default '{}';
