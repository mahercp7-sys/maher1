import Link from "next/link";
import PropertyImage from "./PropertyImage";
import { formatPrice, type Property } from "@/lib/properties";
import { STATUS_STYLE, unitSummary } from "@/lib/units";

export type { Brand } from "@/lib/frame";
import type { Brand } from "@/lib/frame";

export default function PropertyCard({ property, brand }: { property: Property; brand?: Brand }) {
  const sum = unitSummary(property.units);
  const closed = sum.overall === "محجوز" || sum.overall === "مباع";
  return (
    <Link
      href={`/properties/${property.slug}`}
      className="group block overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <PropertyImage property={property} brand={brand} />
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold">
          {property.purpose === "بيع" ? "للبيع" : "للإيجار"}
        </span>
        {sum.total > 1 && !closed && (
          <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
            متبقي {sum.available} من {sum.total}
          </span>
        )}
        {closed && (
          <div className="absolute inset-0 grid place-items-center bg-ink/40">
            <span className={`-rotate-12 rounded-xl border-4 border-white px-6 py-2 text-2xl font-bold shadow-xl ${STATUS_STYLE[sum.overall!]}`}>
              {sum.overall === "مباع" ? "تم البيع" : "محجوز"}
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        <p className="text-xs text-ink-soft">
          {property.type} · {[property.district, property.city].filter(Boolean).join("، ")}
        </p>
        <h3 className="mt-1 font-bold group-hover:text-sand-dark">{property.title}</h3>
        <p className="mt-3 text-lg font-bold text-sand-dark">
          {property.price ? `${formatPrice(property.price)} ريال` : "السعر عند التواصل"}
          {property.purpose === "إيجار" && <span className="text-sm font-normal text-ink-soft"> / سنوي</span>}
        </p>
        {(property.area || property.bedrooms || property.bathrooms) && (
        <div className="mt-4 flex gap-4 border-t border-line pt-4 text-sm text-ink-soft">
          {property.area && <span>{property.area} م²</span>}
          {property.bedrooms && <span>{property.bedrooms} غرف</span>}
          {property.bathrooms && <span>{property.bathrooms} دورات مياه</span>}
        </div>
        )}
      </div>
    </Link>
  );
}
