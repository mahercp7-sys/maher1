import Image from "next/image";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import { getFeaturedProperties } from "@/lib/properties";
import { getContent } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export const revalidate = 60;

const types = ["فيلا", "شقة", "دور", "أرض", "مكتب", "محل"];

export default async function Home() {
  const [featured, c] = await Promise.all([getFeaturedProperties(), getContent()]);

  return (
    <>
      {/* الواجهة الرئيسية */}
      <section className="relative overflow-hidden bg-ink text-white">
        {c.heroImage ? (
          <>
            <Image src={c.heroImage} alt="" fill priority sizes="100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-l from-ink/90 via-ink/70 to-ink/40" />
          </>
        ) : (
          <div
            aria-hidden
            className="absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(circle at 20% 20%, color-mix(in oklab, var(--color-sand) 35%, transparent), transparent 40%), radial-gradient(circle at 80% 80%, color-mix(in oklab, var(--color-ink-soft) 55%, transparent), transparent 45%)",
            }}
          />
        )}
        <div className="container-x relative py-24 md:py-32">
          <p className="text-sm font-bold tracking-wide text-sand">{c.name}</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight md:text-6xl">{c.heroTitle}</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">{c.heroText}</p>

          {/* بحث سريع: فورم عادي بدون جافاسكربت */}
          {c.sections.search && (
          <form
            action="/properties"
            className="mt-10 grid max-w-3xl gap-3 rounded-2xl bg-white p-3 text-ink shadow-2xl sm:grid-cols-[1fr_1fr_auto]"
          >
            <select name="purpose" className="rounded-xl border border-line bg-paper px-4 py-3" defaultValue="">
              <option value="">بيع أو إيجار</option>
              <option value="بيع">للبيع</option>
              <option value="إيجار">للإيجار</option>
            </select>
            <select name="type" className="rounded-xl border border-line bg-paper px-4 py-3" defaultValue="">
              <option value="">كل الأنواع</option>
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <button className="rounded-xl bg-ink px-8 py-3 font-bold text-white transition hover:bg-sand hover:text-ink">
              ابحث
            </button>
          </form>
          )}
        </div>
      </section>

      {/* عقارات مميزة */}
      {c.sections.featured && featured.length > 0 && (
        <section className="container-x py-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-sand-dark">{c.featuredLabel}</p>
              <h2 className="mt-2 text-3xl font-bold">{c.featuredTitle}</h2>
            </div>
            <Link href="/properties" className="text-sm font-bold text-ink-soft hover:text-sand-dark">
              عرض كل العقارات ←
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <PropertyCard key={p.slug} property={p} />
            ))}
          </div>
        </section>
      )}

      {/* الخدمات */}
      {c.sections.services && c.services.length > 0 && (
        <section className="border-y border-line bg-white py-20">
          <div className="container-x">
            <p className="text-sm font-bold text-sand-dark">{c.servicesLabel}</p>
            <h2 className="mt-2 text-3xl font-bold">{c.servicesTitle}</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {c.services.map((s, i) => (
                <div key={i} className="rounded-2xl border border-line p-6">
                  <span className="text-sm font-bold text-sand-dark">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-ink-soft">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* أرقام */}
      {c.sections.stats && c.stats.length > 0 && (
        <section className="container-x flex flex-wrap justify-center gap-x-20 gap-y-10 py-20 text-center">
          {c.stats.map((s, i) => (
            <div key={i}>
              <p className="text-5xl font-bold text-sand-dark">{s.value}</p>
              <p className="mt-2 text-ink-soft">{s.label}</p>
            </div>
          ))}
        </section>
      )}

      {/* دعوة للتواصل */}
      {c.sections.cta && (
      <section className="container-x pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-ink p-10 text-white md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="text-3xl font-bold">{c.ctaTitle}</h2>
            <p className="mt-3 text-white/70">{c.ctaText}</p>
          </div>
          <a
            href={whatsappLink(c.whatsapp, "السلام عليكم، عندي عقار وأبغى أعرضه عندكم")}
            target="_blank"
            rel="noopener"
            className="rounded-full bg-sand px-8 py-3 font-bold text-ink transition hover:bg-white"
          >
            {c.ctaButton}
          </a>
        </div>
      </section>
      )}
    </>
  );
}
