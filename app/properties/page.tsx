import { Suspense } from "react";
import type { Metadata } from "next";
import PropertiesExplorer from "@/components/PropertiesExplorer";
import { getProperties } from "@/lib/properties";
import { brandOf, getContent } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "عقارات للبيع والإيجار في جدة",
  description: "تصفح عقارات للبيع والإيجار في جدة: أدوار أرضية، أدوار أولى، ملاحق، فلل، شقق، أراضي، مكاتب ومحلات.",
  alternates: { canonical: "/properties" },
};

export default async function PropertiesPage() {
  const [properties, c] = await Promise.all([getProperties(), getContent()]);
  const brand = brandOf(c);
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
