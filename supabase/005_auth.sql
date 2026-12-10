-- تسجيل الدخول عبر Supabase Auth:
-- أي مستخدم تضيفه في Supabase ← Authentication ← Users يقدر يدخل لوحة التحكم ويعدّل.
-- التسجيل العام مقفول، فما أحد يقدر يسوي حساب لنفسه.

-- العقارات: المسجلين يشوفون الكل (حتى المخفي) ويضيفون ويعدلون ويحذفون
grant select, insert, update, delete on public.properties to authenticated;
grant usage, select on all sequences in schema public to authenticated;

drop policy if exists "admins read all" on public.properties;
create policy "admins read all" on public.properties
  for select to authenticated using (true);

drop policy if exists "admins insert" on public.properties;
create policy "admins insert" on public.properties
  for insert to authenticated with check (true);

drop policy if exists "admins update" on public.properties;
create policy "admins update" on public.properties
  for update to authenticated using (true) with check (true);

drop policy if exists "admins delete" on public.properties;
create policy "admins delete" on public.properties
  for delete to authenticated using (true);

-- محتوى الموقع: المسجلين يعدلون
grant insert, update on public.site_content to authenticated;

drop policy if exists "admins write content" on public.site_content;
create policy "admins write content" on public.site_content
  for insert to authenticated with check (id = 1);

drop policy if exists "admins update content" on public.site_content;
create policy "admins update content" on public.site_content
  for update to authenticated using (id = 1) with check (id = 1);
