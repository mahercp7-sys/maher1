-- المدراء: بس اللي في هذا الجدول يقدرون يعدلون الموقع
-- (حتى لو أحد سجّل حساب لنفسه، ما يقدر يسوي شي)
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

-- دالة فحص المدير (تتجاوز RLS بأمان عشان ما يصير تكرار)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- العقارات
drop policy if exists "admins read all" on public.properties;
create policy "admins read all" on public.properties
  for select to authenticated using ((select public.is_admin()));

drop policy if exists "admins insert" on public.properties;
create policy "admins insert" on public.properties
  for insert to authenticated with check ((select public.is_admin()));

drop policy if exists "admins update" on public.properties;
create policy "admins update" on public.properties
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "admins delete" on public.properties;
create policy "admins delete" on public.properties
  for delete to authenticated using ((select public.is_admin()));

-- محتوى الموقع
drop policy if exists "admins write content" on public.site_content;
create policy "admins write content" on public.site_content
  for insert to authenticated with check (id = 1 and (select public.is_admin()));

drop policy if exists "admins update content" on public.site_content;
create policy "admins update content" on public.site_content
  for update to authenticated using (id = 1 and (select public.is_admin())) with check (id = 1 and (select public.is_admin()));

-- أول مدير
insert into public.admins (user_id)
select id from auth.users where email = 'zad.adm.ksa@gmail.com'
on conflict do nothing;
