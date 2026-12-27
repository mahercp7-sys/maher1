import { frameChain } from "./frame";

// يخلي Cloudinary يجهز كل صورة بالمقاس والصيغة المناسبة لجهاز الزائر (AVIF/WebP)
// يكفي تحط رابط الصورة من Cloudinary كما هو في قاعدة البيانات
type LoaderProps = { src: string; width: number; quality?: number };

export default function cloudinaryLoader({ src, width, quality }: LoaderProps) {
  const marker = "/upload/";
  const frame = frameChain(src, width);
  if (frame) src = frame.src;
  if (!src.includes("res.cloudinary.com") || !src.includes(marker)) return src;
  const q = `f_auto,q_${quality ?? "auto"}`;
  const params = frame ? `${frame.chain}/${q}` : `${q},c_limit,w_${width}`;
  const [base, rest] = src.split(marker);
  return `${base}${marker}${params}/${rest}`;
}
