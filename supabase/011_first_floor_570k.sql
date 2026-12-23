-- الدور الأول 570 ألف + تحديث الدور الأرضي (مدخل وخزان وعداد مستقل) + الدور الأول ضمن الصور المتحركة
insert into public.properties (slug,title,type,purpose,city,district,price,area,featured,published,image,images,description,features)
values ('first-floor-jeddah-570k','دور أول للبيع بمدخل مستقل ومصعد','دور أول','بيع','جدة','',570000,null,true,true,'https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019007/properties/first-floor-570k-01.jpg',array['https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019007/properties/first-floor-570k-01.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019008/properties/first-floor-570k-02.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019009/properties/first-floor-570k-03.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019009/properties/first-floor-570k-04.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019010/properties/first-floor-570k-05.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019011/properties/first-floor-570k-06.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019011/properties/first-floor-570k-07.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019012/properties/first-floor-570k-08.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019013/properties/first-floor-570k-09.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019013/properties/first-floor-570k-10.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019014/properties/first-floor-570k-11.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019015/properties/first-floor-570k-12.jpg']::text[],
'دور أول جديد بتشطيب حديث، بمدخل مستقل وموقف مستقل (مشتركين مع الملحق فقط)، وخزان مستقل وعداد مستقل. صالة واسعة بنوافذ كبيرة، غرف بأرضيات بورسلان فاتحة وإضاءة سبوت لايت، أبواب منزلقة، دورات مياه حديثة بمرايا مضيئة، مطبخ مبلّط بالكامل، وغرفة غسيل. الدرج من الجرانيت مع مصعد.',
array['مدخل مستقل (مشترك مع الملحق)','موقف مستقل (مشترك مع الملحق)','خزان مستقل','عداد مستقل','مصعد','تشطيب حديث','مرايا مضيئة','أبواب منزلقة','غرفة غسيل']::text[])
on conflict (slug) do update set title=excluded.title, price=excluded.price, images=excluded.images, image=excluded.image, description=excluded.description, features=excluded.features;

update public.properties set
  title = 'دور أرضي للبيع بمدخل مستقل',
  description = 'دور أرضي جديد بتشطيب حديث وأنيق، بمدخل مستقل وخزان مستقل وعداد مستقل. واجهة بإضاءة خارجية، غرف واسعة بأرضيات بورسلان فاتحة وإضاءة سبوت لايت، أبواب خشبية وأبواب منزلقة، مغاسل بمرايا مضيئة، دورات مياه حديثة، ومطبخ مبلّط بالكامل.',
  features = array['مدخل مستقل','خزان مستقل','عداد مستقل','تشطيب حديث','إضاءة سبوت لايت','مرايا مضيئة','أبواب منزلقة','مطبخ مبلّط بالكامل']::text[]
where slug = 'ground-floor-jeddah-600k';

-- الشرائح: الدور الأرضي أول، بعده الدور الأول، ثم صور جدة
update public.site_content
set data = jsonb_set(data,'{heroSlides}',
  (select jsonb_agg(s order by o) from (
     select s, case when s->>'href'='/properties/ground-floor-jeddah-600k' then 0 else 2 end + row_number() over () * 0.001 o
     from jsonb_array_elements(data->'heroSlides') s
     where s->>'href' is distinct from '/properties/first-floor-jeddah-570k'
     union all select '{"image":"https://res.cloudinary.com/t9hw6lnh/image/upload/v1798019007/properties/first-floor-570k-01.jpg","title":"دور أول للبيع · 570,000 ريال","credit":"","href":"/properties/first-floor-jeddah-570k"}'::jsonb, 1
  ) t)),
  updated_at = now()
where id = 1;
