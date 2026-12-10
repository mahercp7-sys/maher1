// يخلي Cloudinary يجهز كل صورة بالمقاس والصيغة المناسبة لجهاز الزائر (AVIF/WebP)
// يكفي تحط رابط الصورة من Cloudinary كما هو في قاعدة البيانات
type LoaderProps = { src: string; width: number; quality?: number };

export default function cloudinaryLoader({ src, width, quality }: LoaderProps) {
  const marker = "/upload/";
  if (!src.includes("res.cloudinary.com") || !src.includes(marker)) return src;
  const params = `f_auto,c_limit,w_${width},q_${quality ?? "auto"}`;
  const [base, rest] = src.split(marker);
  return `${base}${marker}${params}/${rest}`;
}
