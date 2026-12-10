import Link from "next/link";
import PropertyImage from "./PropertyImage";
import { formatPrice, type Property } from "@/lib/properties";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      href={`/properties/${property.slug}`}
      className="group overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <PropertyImage property={property} />
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold">
          {property.purpose === "بيع" ? "للبيع" : "للإيجار"}
        </span>
      </div>
      <div className="p-5">
        <p className="text-xs text-ink-soft">
          {property.type} · {property.district}، {property.city}
        </p>
        <h3 className="mt-1 font-bold group-hover:text-sand-dark">{property.title}</h3>
        <p className="mt-3 text-lg font-bold text-sand-dark">
          {formatPrice(property.price)} ريال
          {property.purpose === "إيجار" && <span className="text-sm font-normal text-ink-soft"> / سنوي</span>}
        </p>
        <div className="mt-4 flex gap-4 border-t border-line pt-4 text-sm text-ink-soft">
          <span>{property.area} م²</span>
          {property.bedrooms && <span>{property.bedrooms} غرف</span>}
          {property.bathrooms && <span>{property.bathrooms} دورات مياه</span>}
        </div>
      </div>
    </Link>
  );
}
