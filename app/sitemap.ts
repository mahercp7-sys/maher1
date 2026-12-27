import type { MetadataRoute } from "next";
import { getProperties } from "@/lib/properties";
import { SITE_URL } from "@/lib/site";

// خريطة الموقع لمحركات البحث: تتحدث تلقائياً مع كل عقار جديد
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = await getProperties();
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/properties`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    ...properties.map((p) => ({
      url: `${SITE_URL}/properties/${p.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: (p.images?.length ? p.images : p.image ? [p.image] : []).slice(0, 10),
    })),
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];
}
