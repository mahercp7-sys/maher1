import { Suspense } from "react";
import type { Metadata } from "next";
import PropertiesExplorer from "@/components/PropertiesExplorer";
import { properties } from "@/lib/properties";

export const metadata: Metadata = {
  title: "العقارات",
  description: "تصفح عقارات للبيع والإيجار: فلل، شقق، أدوار، أراضي، مكاتب ومحلات.",
};

export default function PropertiesPage() {
  return (
    <div className="container-x py-14">
      <h1 className="text-3xl font-bold">العقارات</h1>
      <p className="mt-2 text-ink-soft">فلتر حسب اللي يناسبك</p>
      <div className="mt-8">
        <Suspense>
          <PropertiesExplorer items={properties} />
        </Suspense>
      </div>
    </div>
  );
}
