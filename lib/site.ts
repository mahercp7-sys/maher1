// بيانات المكتب والقائمة صارت في lib/content.ts وتنعدل من لوحة التحكم
export const whatsappLink = (number: string, text?: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// رابط الموقع الأساسي (لمحركات البحث). لو ربطت دومين خاص، غيّر NEXT_PUBLIC_SITE_URL في Vercel
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://maher1-8ctx.vercel.app").replace(/\/$/, "");
