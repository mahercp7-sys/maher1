import { cache } from "react";

// محتوى الموقع: ينعدل من لوحة التحكم ← الصفحة الرئيسية، وينحفظ في Supabase (جدول site_content)
export type Item = { title: string; text: string };
export type Stat = { value: string; label: string };

export type SiteContent = {
  // معلومات المكتب
  name: string;
  shortName: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  city: string;
  address: string;
  license: string;
  social: { x: string; instagram: string; snapchat: string; tiktok: string };
  // الواجهة
  heroTitle: string;
  heroText: string;
  heroImage: string | null;
  // الأقسام
  featuredLabel: string;
  featuredTitle: string;
  servicesLabel: string;
  servicesTitle: string;
  services: Item[];
  stats: Stat[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
};

export const defaultContent: SiteContent = {
  name: "مكتب ماهر العقاري",
  shortName: "ماهر العقارية",
  description:
    "مكتب عقاري متخصص في بيع وتأجير وإدارة العقارات السكنية والتجارية، بخبرة ومعرفة دقيقة بالسوق.",
  phone: "+966500000000",
  whatsapp: "966500000000",
  email: "info@example.com",
  city: "الرياض",
  address: "الرياض، المملكة العربية السعودية",
  license: "رقم رخصة فال: 0000000000",
  social: { x: "", instagram: "", snapchat: "", tiktok: "" },
  heroTitle: "نوصلك لبيتك القادم بثقة",
  heroText:
    "مكتب عقاري متخصص في بيع وتأجير وإدارة العقارات السكنية والتجارية، بخبرة ومعرفة دقيقة بالسوق.",
  heroImage: null,
  featuredLabel: "عقارات مختارة",
  featuredTitle: "أبرز العروض",
  servicesLabel: "خدماتنا",
  servicesTitle: "كل اللي تحتاجه في مكان واحد",
  services: [
    { title: "بيع العقارات", text: "نسوّق عقارك باحترافية ونوصله للمشتري المناسب بأفضل سعر." },
    { title: "التأجير", text: "نلقى لك المستأجر الموثوق ونتابع العقود والتحصيل." },
    { title: "إدارة الأملاك", text: "نهتم بعقارك من الصيانة إلى التقارير الدورية، وأنت مرتاح." },
    { title: "التقييم والاستشارة", text: "نقيّم عقارك بناءً على بيانات السوق الفعلية ونساعدك في القرار." },
  ],
  stats: [
    { value: "+500", label: "عقار تم تسويقه" },
    { value: "+1200", label: "عميل راضٍ" },
    { value: "+10", label: "سنوات خبرة" },
  ],
  ctaTitle: "عندك عقار تبي تبيعه أو تأجره؟",
  ctaText: "كلمنا الحين ونرد عليك خلال دقائق.",
  ctaButton: "تواصل معنا",
};

// يجيب المحتوى مرة وحدة لكل صفحة، ولو صار أي خطأ يرجع للمحتوى الافتراضي (الموقع ما يطيح)
export const getContent = cache(async (): Promise<SiteContent> => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return defaultContent;
  try {
    const res = await fetch(`${url}/rest/v1/site_content?id=eq.1&select=data`, {
      headers: { apikey: key },
      next: { revalidate: 60, tags: ["content"] },
    });
    if (!res.ok) return defaultContent;
    const rows: { data: Partial<SiteContent> }[] = await res.json();
    const data = rows[0]?.data ?? {};
    return { ...defaultContent, ...data, social: { ...defaultContent.social, ...data.social } };
  } catch {
    return defaultContent;
  }
});
