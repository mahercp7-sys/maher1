import Image from "next/image";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import Wave from "@/components/Wave";
import CountUp from "@/components/CountUp";
import HeroSlides from "@/components/HeroSlides";
import { getFeaturedProperties, PROPERTY_TYPES } from "@/lib/properties";
import { cld, getContent } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export const revalidate = 60;


export default async function Home() {
  const [featured, c] = await Promise.all([getFeaturedProperties(), getContent()]);
  const slides = c.heroSlides.length > 0;
  const brand = c.watermark ? { logo: c.logo, name: c.name } : null;

  return (
    <>
      {/* الواجهة الرئيسية */}
      <section className={`relative overflow-hidden bg-ink text-white ${slides ? "flex min-h-[88svh] items-center md:min-h-[92svh]" : ""}`}>
        {slides ? (
          <>
            {/* صور حقيقية تتقلب (تنعدل من لوحة التحكم) */}
            <HeroSlides slides={c.heroSlides} interval={c.heroInterval} />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-l from-ink/80 via-ink/35 to-transparent" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/50 to-transparent" />
          </>
        ) : c.heroImage ? (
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
        {/* عنصر جرافيكي من الهوية (Cloudinary) */}
        {!slides && c.decorImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cld(c.decorImage, "f_auto,q_auto,w_900")}
            alt=""
            aria-hidden
            className="decor-float pointer-events-none absolute -left-24 top-1/2 hidden w-[34rem] -translate-y-1/2 opacity-25 mix-blend-screen md:block lg:-left-10"
          />
        )}
        <div className="container-x pointer-events-none relative pb-32 pt-24 md:pb-44 md:pt-32 [&>*]:pointer-events-auto">
          <p className="hero-in text-sm font-bold tracking-wide text-glow">{c.name}</p>
          <h1 className="hero-in hero-in-2 mt-4 max-w-2xl text-4xl font-bold leading-tight md:text-6xl">{c.heroTitle}</h1>
          <p className="hero-in hero-in-3 mt-6 max-w-xl text-lg leading-8 text-white/80">{c.heroText}</p>

          {/* بحث سريع: فورم عادي بدون جافاسكربت */}
          {c.sections.search && (
          <form
            action="/properties"
            className="hero-in hero-in-4 mt-10 grid max-w-3xl gap-3 rounded-2xl bg-white p-3 text-ink shadow-2xl sm:grid-cols-[1fr_1fr_auto]"
          >
            <select name="purpose" className="rounded-xl border border-line bg-paper px-4 py-3" defaultValue="">
              <option value="">بيع أو إيجار</option>
              <option value="بيع">للبيع</option>
              <option value="إيجار">للإيجار</option>
            </select>
            <select name="type" className="rounded-xl border border-line bg-paper px-4 py-3" defaultValue="">
              <option value="">كل الأنواع</option>
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <button className="rounded-xl bg-ink px-8 py-3 font-bold text-white transition hover:bg-sand hover:text-on-sand">
              ابحث
            </button>
          </form>
          )}
        </div>
        {/* تموج متحرك أسفل الواجهة */}
        <Wave animated className="absolute inset-x-0 bottom-0 text-paper" />
      </section>

      {/* عقارات مميزة */}
      {c.sections.featured && featured.length > 0 && (
        <section className="container-x py-20">
          <div className="reveal flex items-end justify-between gap-4">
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
              <div key={p.slug} className="reveal">
                <PropertyCard property={p} brand={brand} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* الخدمات */}
      {c.sections.services && c.services.length > 0 && (
        <section>
          <Wave className="text-white" />
          <div className="bg-white py-16">
            <div className="container-x">
              <div className="reveal">
                <p className="text-sm font-bold text-sand-dark">{c.servicesLabel}</p>
                <h2 className="mt-2 text-3xl font-bold">{c.servicesTitle}</h2>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {c.services.map((s, i) => (
                  <div
                    key={i}
                    className="reveal group rounded-2xl border border-line p-6 transition hover:-translate-y-1 hover:border-sand hover:shadow-xl"
                  >
                    <span className="text-sm font-bold text-sand-dark">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-ink-soft">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Wave flip className="text-white" />
        </section>
      )}

      {/* أرقام: تبدأ العد لما يوصل لها الزائر */}
      {c.sections.stats && c.stats.length > 0 && (
        <section className="py-10">
          <Wave className="text-ink" />
          <div
            className="relative bg-ink py-14 text-white"
            style={
              c.patternImage
                ? {
                    backgroundImage: `linear-gradient(color-mix(in oklab, var(--color-ink) 88%, transparent), color-mix(in oklab, var(--color-ink) 88%, transparent)), url("${cld(c.patternImage, "f_auto,q_auto,w_240")}")`,
                    backgroundSize: "auto, 120px",
                  }
                : undefined
            }
          >
            <div className="container-x relative flex flex-wrap justify-center gap-x-20 gap-y-10 text-center">
              {c.stats.map((s, i) => (
                <div key={i} className="reveal">
                  <p className="text-5xl font-bold text-glow md:text-6xl">
                    <CountUp value={s.value} />
                  </p>
                  <p className="mt-2 text-white/70">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <Wave flip className="text-ink" />
        </section>
      )}

      {/* دعوة للتواصل */}
      {c.sections.cta && (
      <section className="container-x py-20">
        <div className="reveal flex flex-col items-start justify-between gap-6 rounded-3xl bg-ink p-10 text-white md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="text-3xl font-bold">{c.ctaTitle}</h2>
            <p className="mt-3 text-white/70">{c.ctaText}</p>
          </div>
          <a
            href={whatsappLink(c.whatsapp, "السلام عليكم، عندي عقار وأبغى أعرضه عندكم")}
            target="_blank"
            rel="noopener"
            className="rounded-full bg-sand px-8 py-3 font-bold text-on-sand transition hover:bg-white hover:text-ink"
          >
            {c.ctaButton}
          </a>
        </div>
      </section>
      )}
    </>
  );
}
