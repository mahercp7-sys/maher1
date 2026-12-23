import { Suspense } from "react";
import type { Metadata } from "next";
import PropertiesExplorer from "@/components/PropertiesExplorer";
import { getProperties } from "@/lib/properties";
import { getContent } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "العقارات",
  description: "تصفح عقارات للبيع والإيجار في جدة: فلل، شقق، أدوار، ملاحق، أراضي، مكاتب ومحلات.",
};

export default async function PropertiesPage() {
  const [properties, c] = await Promise.all([getProperties(), getContent()]);
  const brand = c.watermark ? { logo: c.logo, name: c.name } : null;
  return (
    <div className="container-x py-14">
      <h1 className="hero-in text-3xl font-bold">العقارات</h1>
      <p className="hero-in hero-in-2 mt-2 text-ink-soft">فلتر حسب اللي يناسبك</p>
      <div className="mt-8">
        <Suspense>
          <PropertiesExplorer items={properties} brand={brand} />
        </Suspense>
      </div>
    </div>
  );
}
