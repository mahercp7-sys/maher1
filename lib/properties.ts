// بيانات مؤقتة: لاحقاً تنسحب من Supabase بنفس الشكل
export type PropertyType = "فيلا" | "شقة" | "دور" | "أرض" | "مكتب" | "محل";
export type Purpose = "بيع" | "إيجار";

export type Property = {
  slug: string;
  title: string;
  type: PropertyType;
  purpose: Purpose;
  city: string;
  district: string;
  price: number;
  area: number;
  bedrooms?: number;
  bathrooms?: number;
  image?: string; // رابط Cloudinary لاحقاً
  featured?: boolean;
  description: string;
  features: string[];
};

export const properties: Property[] = [
  {
    slug: "villa-al-narjis",
    title: "فيلا مودرن بحي النرجس",
    type: "فيلا",
    purpose: "بيع",
    city: "الرياض",
    district: "النرجس",
    price: 2850000,
    area: 375,
    bedrooms: 5,
    bathrooms: 6,
    featured: true,
    description:
      "فيلا بتصميم عصري على شارع 20 متر، مدخلين، ملحق خارجي، ومسبح. تشطيب فاخر وقريبة من الخدمات.",
    features: ["مسبح", "ملحق خارجي", "مدخلين", "تكييف مركزي", "مصعد"],
  },
  {
    slug: "apartment-al-yasmin",
    title: "شقة عوائل بحي الياسمين",
    type: "شقة",
    purpose: "إيجار",
    city: "الرياض",
    district: "الياسمين",
    price: 65000,
    area: 160,
    bedrooms: 3,
    bathrooms: 3,
    featured: true,
    description:
      "شقة واسعة في عمارة حديثة، مطبخ راكب، موقف خاص، ودخول ذكي. الإيجار سنوي.",
    features: ["مطبخ راكب", "موقف خاص", "دخول ذكي", "قريبة من المدارس"],
  },
  {
    slug: "floor-al-malqa",
    title: "دور أرضي بحي الملقا",
    type: "دور",
    purpose: "بيع",
    city: "الرياض",
    district: "الملقا",
    price: 1450000,
    area: 220,
    bedrooms: 4,
    bathrooms: 4,
    featured: true,
    description: "دور أرضي مع حوش خاص ومدخل مستقل، بناء شخصي وجودة عالية.",
    features: ["حوش خاص", "مدخل مستقل", "بناء شخصي"],
  },
  {
    slug: "land-al-arid",
    title: "أرض سكنية بحي العارض",
    type: "أرض",
    purpose: "بيع",
    city: "الرياض",
    district: "العارض",
    price: 1200000,
    area: 600,
    featured: true,
    description: "أرض سكنية على شارعين، مناسبة لبناء فيلا أو دبلكس، صك إلكتروني.",
    features: ["زاوية", "شارعين", "صك إلكتروني"],
  },
  {
    slug: "office-olaya",
    title: "مكتب إداري على طريق العليا",
    type: "مكتب",
    purpose: "إيجار",
    city: "الرياض",
    district: "العليا",
    price: 120000,
    area: 140,
    bathrooms: 2,
    description: "مكتب مجهز في برج إداري مع مواقف وأمن 24 ساعة وإطلالة على الطريق.",
    features: ["مواقف", "أمن 24 ساعة", "مجهز بالكامل"],
  },
  {
    slug: "shop-al-sahafa",
    title: "محل تجاري بحي الصحافة",
    type: "محل",
    purpose: "إيجار",
    city: "الرياض",
    district: "الصحافة",
    price: 90000,
    area: 80,
    description: "محل على شارع تجاري حيوي بواجهة زجاجية، مناسب للمطاعم والتجزئة.",
    features: ["واجهة زجاجية", "شارع تجاري", "مواقف أمامية"],
  },
];

export const getProperty = (slug: string) => properties.find((p) => p.slug === slug);

export const formatPrice = (n: number) => new Intl.NumberFormat("ar-SA").format(n);
