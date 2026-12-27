import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PropertyImage from "@/components/PropertyImage";
import PropertyGallery from "@/components/PropertyGallery";
import PropertyCard from "@/components/PropertyCard";
import { formatPrice, getProperties, getProperty } from "@/lib/properties";
import { SITE_URL, whatsappLink } from "@/lib/site";
import { framedUrl } from "@/lib/frame";
import { brandOf, getContent } from "@/lib/content";
import { STATUS_STYLE, unitSummary } from "@/lib/units";

type Props = { params: Promise<{ slug: string }> };

// العقارات الموجودة تتجهز وقت البناء، والجديدة تتجهز أول ما أحد يفتحها
export const revalidate = 60;

export async function generateStaticParams() {
  const properties = await getProperties();
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [p, site] = await Promise.all([getProperty((await params).slug), getContent()]);
  if (!p) return {};
  const where = [p.district, p.city].filter(Boolean).join("، ");
  const price = p.price ? ` بسعر ${new Intl.NumberFormat("en-US").format(p.price)} ريال` : "";
  const title = `${p.title} في ${where}${price}`;
  const description = `${p.type} ${p.purpose === "بيع" ? "للبيع" : "للإيجار"} في ${where}${price}. ${p.description}`.slice(0, 160);
  const img = p.images?.[0] ?? p.image;
  return {
    title,
    description,
    alternates: { canonical: `/properties/${p.slug}` },
    openGraph: {
      title,
      description,
      url: `/properties/${p.slug}`,
      type: "article",
      ...(img && { images: [{ url: framedUrl(img, brandOf(site), 1200, "1200:630"), width: 1200, height: 630, alt: p.title }] }),
    },
  };
}

export default async function PropertyPage({ params }: Props) {
  const slug = (await params).slug;
  const [p, site, all] = await Promise.all([getProperty(slug), getContent(), getProperties()]);
  if (!p) notFound();
  const others = all.filter((x) => x.slug !== slug).slice(0, 3);
  const brand = brandOf(site);

  const facts = [
    { label: "النوع", value: p.type },
    p.area && { label: "المساحة", value: `${p.area} م²` },
    p.bedrooms && { label: "الغرف", value: p.bedrooms },
    p.bathrooms && { label: "دورات المياه", value: p.bathrooms },
    p.district && { label: "الحي", value: p.district },
    { label: "المدينة", value: p.city },
  ].filter(Boolean) as { label: string; value: string | number }[];

  const units = p.units ?? [];
  const sum = unitSummary(units);

  const ld = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: p.title,
    description: p.description,
    url: `${SITE_URL}/properties/${p.slug}`,
    image: (p.images?.length ? p.images : p.image ? [p.image] : []).slice(0, 6),
    ...(p.price > 0 && { offers: { "@type": "Offer", price: p.price, priceCurrency: "SAR", availability: sum.overall && sum.overall !== "متاح" ? "https://schema.org/SoldOut" : "https://schema.org/InStock" } }),
    address: { "@type": "PostalAddress", addressLocality: p.city, addressCountry: "SA", ...(p.district && { addressRegion: p.district }) },
  };

  return (
    <div className="container-x py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Link href="/properties" className="text-sm text-ink-soft hover:text-sand-dark">
        → رجوع للعقارات
      </Link>

      <PropertyGallery
        images={p.images?.length ? p.images : p.image ? [p.image] : []}
        title={p.title}
        brand={brand}
      />
      {!p.image && !p.images?.length && (
        <div className="relative mt-6 aspect-[16/7] overflow-hidden rounded-3xl">
          <PropertyImage property={p} priority sizes="100vw" />
        </div>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-sand/20 px-3 py-1 text-xs font-bold text-sand-dark">
              {p.purpose === "بيع" ? "للبيع" : "للإيجار"}
            </span>
            {sum.overall && sum.overall !== "متاح" && (
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLE[sum.overall]}`}>{sum.overall === "مباع" ? "تم البيع" : "محجوز بالكامل"}</span>
            )}
          </div>
          <h1 className="mt-4 text-3xl font-bold md:text-4xl">{p.title}</h1>
          <p className="mt-2 text-ink-soft">
            {[p.district, p.city].filter(Boolean).join("، ")}
          </p>

          {sum.total > 0 && (
            <section className="reveal mt-8 rounded-3xl border border-line bg-white p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">الوحدات المتوفرة من هذا النموذج</h2>
                  <p className="mt-1 text-sm text-ink-soft">
                    {sum.total} وحدات بنفس التصميم · متبقي <b className="text-emerald-700">{sum.available}</b>
                  </p>
                </div>
                <div className="flex gap-3 text-xs text-ink-soft">
                  {(["متاح", "محجوز", "مباع"] as const).map((s) => (
                    <span key={s} className="flex items-center gap-1.5">
                      <i className={`size-2.5 rounded-full ${STATUS_STYLE[s]}`} /> {s}
                    </span>
                  ))}
                </div>
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {units.map((u, i) => (
                  <li
                    key={i}
                    className={`relative overflow-hidden rounded-2xl border p-4 text-center ${u.status === "متاح" ? "border-emerald-200 bg-emerald-50" : u.status === "محجوز" ? "border-amber-200 bg-amber-50" : "border-red-200 bg-red-50"}`}
                  >
                    <p className="font-bold">{u.label}</p>
                    <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLE[u.status]}`}>{u.status}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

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

          {p.features.length > 0 && (
            <>
              <h2 className="mt-10 text-xl font-bold">المميزات</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="reveal flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 text-sm font-bold">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand/20 text-sand-dark">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="h-fit rounded-3xl bg-ink p-8 text-white lg:sticky lg:top-24">
          <p className="text-sm text-white/60">السعر</p>
          <p className="mt-1 text-3xl font-bold text-glow">
            {p.price ? (
              <>
                {formatPrice(p.price)} <span className="text-base">ريال</span>
              </>
            ) : (
              <span className="text-2xl">السعر عند التواصل</span>
            )}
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
          {p.location && (
            <a
              href={p.location}
              target="_blank"
              rel="noopener"
              className="mt-3 block rounded-full border border-white/20 py-3 text-center font-bold transition hover:bg-white/10"
            >
              📍 الموقع على الخريطة
            </a>
          )}
        </aside>
      </div>

      {/* عقارات ثانية */}
      {others.length > 0 && (
        <section className="mt-20">
          <div className="reveal flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-sand-dark">من عروض {site.shortName}</p>
              <h2 className="mt-2 text-2xl font-bold">عقارات قد تعجبك</h2>
            </div>
            <Link href="/properties" className="text-sm font-bold text-ink-soft hover:text-sand-dark">
              كل العقارات ←
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <div key={o.slug} className="reveal">
                <PropertyCard property={o} brand={brand} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
