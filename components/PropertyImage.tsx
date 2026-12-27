import Image from "next/image";
import type { Property } from "@/lib/properties";
import { framed, type Brand } from "@/lib/frame";

// تعرض صورة العقار، ولو ما فيه صورة تعرض خلفية بديلة خفيفة
export default function PropertyImage({
  property,
  priority,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  brand,
}: {
  brand?: Brand;
  property: Property;
  priority?: boolean;
  sizes?: string;
}) {
  if (property.image) {
    return (
      <Image
        src={framed(property.image, brand ?? null, "4:3")}
        alt={property.title}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }
  return (
    <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-ink to-ink-soft">
      <span className="text-5xl font-bold text-sand/40">{property.type}</span>
    </div>
  );
}
