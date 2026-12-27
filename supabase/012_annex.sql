-- الملحق (السعر يتحدد من لوحة التحكم) + إضافته للصور المتحركة بعد الدور الأول
insert into public.properties (slug,title,type,purpose,city,district,price,area,featured,published,image,images,description,features)
values ('annex-jeddah','ملحق للبيع بسطح خاص ومصعد','ملحق','بيع','جدة','',0,null,true,true,'https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356970/properties/annex-01.jpg',array['https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356970/properties/annex-01.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356971/properties/annex-02.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356972/properties/annex-03.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356972/properties/annex-04.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356973/properties/annex-05.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356974/properties/annex-06.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356974/properties/annex-07.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356975/properties/annex-08.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356976/properties/annex-09.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356976/properties/annex-10.jpg','https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356977/properties/annex-11.jpg']::text[],
'ملحق جديد بتشطيب حديث في نفس عمارة الدور الأرضي والدور الأول، بسطح خاص واسع بإضاءة خارجية وإطلالة مفتوحة، وترّاس إضافي. المدخل والموقف مشتركين مع الدور الأول فقط، والوصول بالمصعد أو الدرج. صالة واسعة بنوافذ كبيرة، غرف بأرضيات بورسلان فاتحة وإضاءة سبوت لايت، دورة مياه حديثة بمرآة مضيئة، مطبخ مبلّط بالكامل، وغرفة غسيل.',
array['سطح خاص واسع','ترّاس بإطلالة مفتوحة','مدخل مشترك مع الدور الأول فقط','موقف مشترك مع الدور الأول فقط','مصعد','تشطيب حديث','إضاءة سبوت لايت','مرآة مضيئة','مطبخ مبلّط بالكامل','غرفة غسيل']::text[])
on conflict (slug) do update set title=excluded.title, images=excluded.images, image=excluded.image, description=excluded.description, features=excluded.features;

update public.site_content
set data = jsonb_set(data,'{heroSlides}',
  (select jsonb_agg(s order by o) from (
     select s, case s->>'href' when '/properties/ground-floor-jeddah-600k' then 0 when '/properties/first-floor-jeddah-570k' then 1 else 3 end + row_number() over () * 0.001 o
     from jsonb_array_elements(data->'heroSlides') s
     where s->>'href' is distinct from '/properties/annex-jeddah'
     union all select '{"image":"https://res.cloudinary.com/t9hw6lnh/image/upload/v1798356970/properties/annex-01.jpg","title":"ملحق بسطح خاص للبيع","credit":"","href":"/properties/annex-jeddah"}'::jsonb, 2
  ) t)),
  updated_at = now()
where id = 1;
select jsonb_array_length(data->'heroSlides') n, (select count(*) from public.properties) props from public.site_content where id=1;