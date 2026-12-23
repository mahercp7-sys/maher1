"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import PropertyCard, { type Brand } from "./PropertyCard";
import type { Property } from "@/lib/properties";

export default function PropertiesExplorer({ items, brand }: { items: Property[]; brand?: Brand }) {
  const params = useSearchParams();
  const [purpose, setPurpose] = useState(params.get("purpose") ?? "");
  const [type, setType] = useState(params.get("type") ?? "");
  const [district, setDistrict] = useState("");

  const types = useMemo(() => [...new Set(items.map((p) => p.type))], [items]);
  const districts = useMemo(() => [...new Set(items.map((p) => p.district).filter(Boolean))], [items]);

  const results = items.filter(
    (p) =>
      (!purpose || p.purpose === purpose) &&
      (!type || p.type === type) &&
      (!district || p.district === district),
  );

  const select = "rounded-xl border border-line bg-white px-4 py-3";

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">
        <select value={purpose} onChange={(e) => setPurpose(e.target.value)} className={select}>
          <option value="">بيع وإيجار</option>
          <option value="بيع">للبيع</option>
          <option value="إيجار">للإيجار</option>
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)} className={select}>
          <option value="">كل الأنواع</option>
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select value={district} onChange={(e) => setDistrict(e.target.value)} className={select}>
          <option value="">كل الأحياء</option>
          {districts.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </div>

      <p className="mt-6 text-sm text-ink-soft">{results.length} عقار</p>

      {results.length ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <div key={p.slug} className="reveal">
              <PropertyCard property={p} brand={brand} />
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center text-ink-soft">
          ما فيه عقارات تطابق البحث حالياً
        </p>
      )}
    </>
  );
}
