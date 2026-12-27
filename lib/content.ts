import { cache, type CSSProperties } from "react";

// محتوى الموقع: ينعدل من لوحة التحكم ← الصفحة الرئيسية، وينحفظ في Supabase (جدول site_content)
export type Item = { title: string; text: string };
export type Stat = { value: string; label: string };

// صورة متحركة في الواجهة
export type Slide = { image: string; title: string; credit: string; href?: string };

export type NavLink = { label: string; href: string };

export type SiteContent = {
  // الهوية (كل الملفات في Cloudinary)
  logo: string | null; // شعار الهيدر
  showNameWithLogo: boolean; // يكتب اسم المكتب جنب الشعار
  watermark: boolean; // شعار الشركة على صور العقارات
  footerLogo: string | null; // شعار الفوتر (الكامل)
  icon: string | null; // أيقونة المتصفح
  decorImage: string | null; // عنصر جرافيكي كبير في الواجهة
  patternImage: string | null; // نقشة تتكرر في خلفية الأقسام الغامقة
  fontName: string;
  fontRegular: string | null; // ملف الخط العادي
  fontBold: string | null; // ملف الخط العريض
  colors: { primary: string; accent: string; background: string };
  // الهيدر
  nav: NavLink[];
  headerButton: { show: boolean; text: string };
  // إظهار وإخفاء أقسام الرئيسية
  sections: { search: boolean; featured: boolean; services: boolean; stats: boolean; cta: boolean };
  // صفحة من نحن
  aboutTitle: string;
  aboutText: string;
  values: Item[];
  // صفحة تواصل معنا
  contactTitle: string;
  contactText: string;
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
  googleVerification: string; // كود التحقق من Google Search Console
  social: { x: string; instagram: string; snapchat: string; tiktok: string };
  // الواجهة
  heroTitle: string;
  heroText: string;
  heroImage: string | null;
  heroSlides: Slide[]; // صور تتقلب في الواجهة (لها الأولوية على صورة الخلفية)
  heroInterval: number; // ثواني لكل صورة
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

// الحقول اللي قيمتها ملف مرفوع (صورة أو خط)
// هوية سُقُف على صور العقارات (إطار بلون الهوية والشعار الكامل)
export function brandOf(c: SiteContent) {
  return c.watermark ? { logo: c.logo, name: c.name, color: c.colors.primary, frameLogo: c.footerLogo ?? c.logo } : null;
}

export const ASSET_FIELDS = [
  "logo",
  "footerLogo",
  "icon",
  "heroImage",
  "decorImage",
  "patternImage",
  "fontRegular",
  "fontBold",
] as const;

export const defaultContent: SiteContent = {
  logo: null,
  showNameWithLogo: true,
  watermark: true,
  footerLogo: null,
  icon: null,
  decorImage: null,
  patternImage: null,
  fontName: "",
  fontRegular: null,
  fontBold: null,
  colors: { primary: "#0b1f33", accent: "#c8a96a", background: "#f7f5f0" },
  nav: [
    { label: "الرئيسية", href: "/" },
    { label: "العقارات", href: "/properties" },
    { label: "من نحن", href: "/about" },
    { label: "تواصل معنا", href: "/contact" },
  ],
  headerButton: { show: true, text: "تواصل واتساب" },
  sections: { search: true, featured: true, services: true, stats: true, cta: true },
  aboutTitle: "",
  aboutText: "",
  values: [
    { title: "الثقة", text: "نتعامل بشفافية كاملة في الأسعار والعقود والتفاصيل." },
    { title: "الخبرة", text: "نعرف السوق والأحياء ونعطيك رأي مبني على أرقام حقيقية." },
    { title: "السرعة", text: "نرد عليك بسرعة ونختصر عليك وقت البحث والإجراءات." },
  ],
  contactTitle: "تواصل معنا",
  contactText: "نسعد بخدمتك، اختر الطريقة اللي تناسبك.",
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
  heroSlides: [],
  googleVerification: "",
  heroInterval: 6,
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
    return mergeContent(rows[0]?.data);
  } catch {
    return defaultContent;
  }
});

// يدمج المحفوظ مع الافتراضي (عشان أي خانة جديدة نضيفها مستقبلاً تاخذ قيمة افتراضية)
export function mergeContent(data: Partial<SiteContent> = {}): SiteContent {
  const d = defaultContent;
  return {
    ...d,
    ...data,
    social: { ...d.social, ...data.social },
    colors: { ...d.colors, ...data.colors },
    headerButton: { ...d.headerButton, ...data.headerButton },
    sections: { ...d.sections, ...data.sections },
  };
}

// صورة Cloudinary بمقاس معيّن
export const cld = (url: string, t: string) => url.replace("/upload/", `/upload/${t}/`);

export const isHex = (v: string) => /^#[0-9a-f]{6}$/i.test(v);

// إضاءة اللون (0 غامق ← 1 فاتح)
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// متغيرات الألوان والخط اللي يستخدمها كل الموقع
export function themeVars(c: SiteContent): CSSProperties {
  const { colors } = c;
  const p = isHex(colors.primary) ? colors.primary : defaultContent.colors.primary;
  const a = isHex(colors.accent) ? colors.accent : defaultContent.colors.accent;
  const b = isHex(colors.background) ? colors.background : defaultContent.colors.background;
  return {
    ...(c.fontRegular && { "--font-brand": '"BrandFont"' }),
    // لون الكتابة فوق أزرار لون التمييز: أبيض لو اللون غامق، وغامق لو فاتح
    "--color-on-sand": luminance(a) < 0.35 ? "#ffffff" : p,
    "--color-ink": p,
    "--color-ink-soft": `color-mix(in oklab, ${p} 70%, white)`,
    "--color-sand": a,
    "--color-sand-dark": `color-mix(in oklab, ${a} 78%, black)`,
    "--color-paper": b,
    "--color-line": `color-mix(in oklab, ${b} 88%, ${p})`,
    // لون فاتح من لون التمييز: للنصوص فوق الخلفيات الغامقة
    "--color-glow": `color-mix(in oklab, ${a} 45%, white)`,
  } as CSSProperties;
}
