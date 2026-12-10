// بيانات المكتب: عدّلها هنا وتتغير في كل الموقع
export const site = {
  name: "مكتب ماهر العقاري",
  shortName: "ماهر العقارية",
  tagline: "نوصلك لبيتك القادم بثقة",
  description:
    "مكتب عقاري متخصص في بيع وتأجير وإدارة العقارات السكنية والتجارية، بخبرة ومعرفة دقيقة بالسوق.",
  phone: "+966500000000",
  whatsapp: "966500000000",
  email: "info@example.com",
  city: "الرياض",
  address: "الرياض، المملكة العربية السعودية",
  license: "رقم رخصة فال: 0000000000",
  social: {
    x: "https://x.com/",
    instagram: "https://instagram.com/",
    snapchat: "https://snapchat.com/",
  },
};

export const nav = [
  { href: "/", label: "الرئيسية" },
  { href: "/properties", label: "العقارات" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
];

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
