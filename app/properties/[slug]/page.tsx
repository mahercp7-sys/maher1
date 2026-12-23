import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PropertyImage from "@/components/PropertyImage";
import BrandMark from "@/components/BrandMark";
import { formatPrice, getProperties, getProperty } from "@/lib/properties";
import { whatsappLink } from "@/lib/site";
import { getContent } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

// العقارات الموجودة تتجهز وقت البناء، والجديدة تتجهز أول ما أحد يفتحها
export const revalidate = 60;

export async function generateStaticParams() {
  const properties = await getProperties();
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProperty((await params).slug);
  return p ? { title: p.title, description: p.description } : {};
}

export default async function PropertyPage({ params }: Props) {
  const [p, site] = await Promise.all([getProperty((await params).slug), getContent()]);
  if (!p) notFound();

  const facts = [
    { label: "النوع", value: p.type },
    p.area && { label: "المساحة", value: `${p.area} م²` },
    p.bedrooms && { label: "الغرف", value: p.bedrooms },
    p.bathrooms && { label: "دورات المياه", value: p.bathrooms },
    p.district && { label: "الحي", value: p.district },
    { label: "المدينة", value: p.city },
  ].filter(Boolean) as { label: string; value: string | number }[];

  return (
    <div className="container-x py-10">
      <Link href="/properties" className="text-sm text-ink-soft hover:text-sand-dark">
        → رجوع للعقارات
      </Link>

      <div className="hero-in relative mt-6 aspect-[16/7] overflow-hidden rounded-3xl">
        <PropertyImage property={p} priority sizes="100vw" />
        {site.watermark && p.image && <BrandMark logo={site.logo} name={site.name} />}
      </div>

      {/* معرض الصور: الضغط على الصورة يفتحها بحجم كامل */}
      {p.images && p.images.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {p.images.map((src, i) => (
            <a
              key={src}
              href={src}
              target="_blank"
              rel="noopener"
              className="relative aspect-square overflow-hidden rounded-xl"
            >
              <Image
                src={src}
                alt={`${p.title} - صورة ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 25vw, 33vw"
                className="object-cover transition hover:scale-105"
              />
            </a>
          ))}
        </div>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div>
          <span className="rounded-full bg-sand/20 px-3 py-1 text-xs font-bold text-sand-dark">
            {p.purpose === "بيع" ? "للبيع" : "للإيجار"}
          </span>
          <h1 className="mt-4 text-3xl font-bold md:text-4xl">{p.title}</h1>
          <p className="mt-2 text-ink-soft">
            {[p.district, p.city].filter(Boolean).join("، ")}
          </p>

          <dl className="reveal mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-line bg-white p-4">
                <dt className="text-xs text-ink-soft">{f.label}</dt>
                <dd className="mt-1 font-bold">{f.value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-10 text-xl font-bold">الوصف</h2>
          <p className="mt-3 leading-8 text-ink-soft">{p.description}</p>

          <h2 className="mt-10 text-xl font-bold">المميزات</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {p.features.map((f) => (
              <li key={f} className="rounded-full border border-line bg-white px-4 py-2 text-sm">
                {f}
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit rounded-3xl bg-ink p-8 text-white lg:sticky lg:top-24">
          <p className="text-sm text-white/60">السعر</p>
          <p className="mt-1 text-3xl font-bold text-glow">
            {formatPrice(p.price)} <span className="text-base">ريال</span>
          </p>
          {p.purpose === "إيجار" && <p className="text-sm text-white/60">سنوياً</p>}
          <a
            href={whatsappLink(site.whatsapp, `السلام عليكم، أبغى أستفسر عن: ${p.title}`)}
            target="_blank"
            rel="noopener"
            className="mt-8 block rounded-full bg-sand py-3 text-center font-bold text-on-sand transition hover:bg-white hover:text-ink"
          >
            استفسر واتساب
          </a>
          <a
            href={`tel:${site.phone}`}
            className="mt-3 block rounded-full border border-white/20 py-3 text-center font-bold transition hover:bg-white/10"
          >
            اتصل بنا
          </a>
        </aside>
      </div>
    </div>
  );
}
