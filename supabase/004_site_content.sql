-- محتوى الصفحة الرئيسية ومعلومات المكتب (صف واحد فيه كل المحتوى)
create table if not exists public.site_content (
  id         int primary key default 1 check (id = 1),
  data       jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

drop policy if exists "public read content" on public.site_content;
create policy "public read content" on public.site_content
  for select to anon, authenticated using (true);

grant select on public.site_content to anon, authenticated;
grant all on public.site_content to service_role;

insert into public.site_content (id) values (1) on conflict (id) do nothing;
