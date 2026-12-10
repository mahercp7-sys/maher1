// بيانات المكتب والقائمة صارت في lib/content.ts وتنعدل من لوحة التحكم
export const whatsappLink = (number: string, text?: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
