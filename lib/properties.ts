// العقارات تنسحب من Supabase. الموقع يتحدث تلقائياً كل دقيقة بدون ما يبطّئ الزوار.
// أنواع العقارات (لازم تطابق القائمة في قاعدة البيانات: supabase/009_types_floors.sql)
import type { Unit } from "./units";

export const PROPERTY_TYPES = ["فيلا", "شقة", "دور أرضي", "دور أول", "دور ثاني", "ملحق", "دور", "عمارة", "أرض", "مكتب", "محل"] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];
export type Purpose = "بيع" | "إيجار";

export type Property = {
  slug: string;
  title: string;
  type: PropertyType;
  purpose: Purpose;
  city: string;
  district: string;
  price: number;
  area: number | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  image?: string | null; // الصورة الرئيسية (رابط Cloudinary)
  images?: string[] | null; // صور المعرض
  featured?: boolean;
  description: string;
  features: string[];
  units?: Unit[] | null; // وحدات بنفس التصميم وحالة كل وحدة
  location?: string | null; // رابط Google Maps
};

export const REVALIDATE_SECONDS = 60;

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

async function query(params: string): Promise<Property[]> {
  if (!url || !key) {
    throw new Error("متغيرات Supabase ناقصة: NEXT_PUBLIC_SUPABASE_URL و NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }
  const res = await fetch(`${url}/rest/v1/properties?select=*&published=eq.true&${params}`, {
    headers: { apikey: key },
    next: { revalidate: REVALIDATE_SECONDS, tags: ["properties"] },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  return res.json();
}

export const getProperties = () => query("order=created_at.desc");

export const getFeaturedProperties = () => query("featured=eq.true&order=created_at.desc");

export async function getProperty(slug: string) {
  const rows = await query(`slug=eq.${encodeURIComponent(slug)}&limit=1`);
  return rows[0];
}

export const formatPrice = (n: number) => new Intl.NumberFormat("ar-SA").format(n);
