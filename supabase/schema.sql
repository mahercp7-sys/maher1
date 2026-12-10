-- جدول العقارات: انسخ هذا الملف كامل وشغله في Supabase ← SQL Editor

create table if not exists public.properties (
  id          bigint generated always as identity primary key,
  slug        text unique not null,            -- رابط العقار (حروف إنجليزية وشرطات)
  title       text not null,
  type        text not null check (type in ('فيلا','شقة','دور','أرض','مكتب','محل')),
  purpose     text not null check (purpose in ('بيع','إيجار')),
  city        text not null default 'الرياض',
  district    text not null,
  price       numeric not null check (price >= 0),
  area        numeric not null check (area > 0),
  bedrooms    int,
  bathrooms   int,
  image       text,                            -- الصورة الرئيسية: رابط من Cloudinary
  images      text[] not null default '{}',    -- صور المعرض: روابط من Cloudinary
  featured    boolean not null default false,  -- يظهر في الرئيسية
  published   boolean not null default true,   -- false = مخفي عن الموقع
  description text not null default '',
  features    text[] not null default '{}',
  created_at  timestamptz not null default now()
);

-- الحماية: الزوار يقدرون يقرون العقارات المنشورة فقط، وما أحد يعدل من الموقع
alter table public.properties enable row level security;

-- صلاحية القراءة للزوار (المشاريع الجديدة في Supabase ما تعطيها تلقائياً)
grant select on public.properties to anon, authenticated;

drop policy if exists "public read published" on public.properties;
create policy "public read published" on public.properties
  for select to anon, authenticated
  using (published = true);

-- بيانات البداية (نفس العقارات اللي كانت في الكود)
insert into public.properties
  (slug, title, type, purpose, city, district, price, area, bedrooms, bathrooms, featured, description, features)
values
  ('villa-al-narjis', 'فيلا مودرن بحي النرجس', 'فيلا', 'بيع', 'الرياض', 'النرجس', 2850000, 375, 5, 6, true,
   'فيلا بتصميم عصري على شارع 20 متر، مدخلين، ملحق خارجي، ومسبح. تشطيب فاخر وقريبة من الخدمات.',
   array['مسبح','ملحق خارجي','مدخلين','تكييف مركزي','مصعد']),
  ('apartment-al-yasmin', 'شقة عوائل بحي الياسمين', 'شقة', 'إيجار', 'الرياض', 'الياسمين', 65000, 160, 3, 3, true,
   'شقة واسعة في عمارة حديثة، مطبخ راكب، موقف خاص، ودخول ذكي. الإيجار سنوي.',
   array['مطبخ راكب','موقف خاص','دخول ذكي','قريبة من المدارس']),
  ('floor-al-malqa', 'دور أرضي بحي الملقا', 'دور', 'بيع', 'الرياض', 'الملقا', 1450000, 220, 4, 4, true,
   'دور أرضي مع حوش خاص ومدخل مستقل، بناء شخصي وجودة عالية.',
   array['حوش خاص','مدخل مستقل','بناء شخصي']),
  ('land-al-arid', 'أرض سكنية بحي العارض', 'أرض', 'بيع', 'الرياض', 'العارض', 1200000, 600, null, null, true,
   'أرض سكنية على شارعين، مناسبة لبناء فيلا أو دبلكس، صك إلكتروني.',
   array['زاوية','شارعين','صك إلكتروني']),
  ('office-olaya', 'مكتب إداري على طريق العليا', 'مكتب', 'إيجار', 'الرياض', 'العليا', 120000, 140, null, 2, false,
   'مكتب مجهز في برج إداري مع مواقف وأمن 24 ساعة وإطلالة على الطريق.',
   array['مواقف','أمن 24 ساعة','مجهز بالكامل']),
  ('shop-al-sahafa', 'محل تجاري بحي الصحافة', 'محل', 'إيجار', 'الرياض', 'الصحافة', 90000, 80, null, null, false,
   'محل على شارع تجاري حيوي بواجهة زجاجية، مناسب للمطاعم والتجزئة.',
   array['واجهة زجاجية','شارع تجاري','مواقف أمامية'])
on conflict (slug) do nothing;
