import Image from "next/image";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import Wave from "@/components/Wave";
import CountUp from "@/components/CountUp";
import HeroSlides from "@/components/HeroSlides";
import SplitWords from "@/components/SplitWords";
import Marquee from "@/components/Marquee";
import { getFeaturedProperties, PROPERTY_TYPES } from "@/lib/properties";
import { brandOf, cld, getContent } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export const revalidate = 60;


export default async function Home() {
  const [featured, c] = await Promise.all([getFeaturedProperties(), getContent()]);
  const slides = c.heroSlides.length > 0;
  const brand = brandOf(c);

  return (
    <>
      {/* الواجهة الرئيسية */}
      <section className={`relative overflow-hidden bg-ink text-white ${slides ? "flex min-h-[88svh] items-center md:min-h-[92svh]" : ""}`}>
        {slides ? (
          <>
            {/* صور حقيقية تتقلب (تنعدل من لوحة التحكم) */}
            <div className="hero-zoom absolute inset-0">
              <HeroSlides slides={c.heroSlides} interval={c.heroInterval} />
            </div>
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
        {/* أسهم الهوية تطفو بالخلفية */}
        {c.logo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cld(c.logo, "f_auto,q_auto,w_900")}
            alt=""
            aria-hidden
            className="chevron-drift pointer-events-none absolute -left-16 bottom-28 hidden w-[30rem] opacity-[0.12] md:block"
          />
        )}
        <div className="hero-away container-x pointer-events-none relative pb-32 pt-24 md:pb-44 md:pt-32 [&>*]:pointer-events-auto">
          <p className="hero-in flex items-center gap-3 text-sm font-bold tracking-wide text-glow">
            <span className="draw-line inline-block h-px w-10 bg-glow" />
            {c.name}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-7xl">
            <SplitWords text={c.heroTitle} />
          </h1>
          <p className="hero-in hero-in-4 mt-6 max-w-xl text-lg leading-8 text-white/80">{c.heroText}</p>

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
            <button className="shine rounded-xl bg-ink px-8 py-3 font-bold text-white transition hover:bg-sand hover:text-on-sand">
              ابحث
            </button>
          </form>
          )}
        </div>
        {/* مؤشر انزل */}
        <div aria-hidden className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 md:block">
          <div className="flex h-11 w-7 justify-center rounded-full border-2 border-white/50 pt-2">
            <span className="scroll-dot block size-1.5 rounded-full bg-white" />
          </div>
        </div>
        {/* تموج متحرك أسفل الواجهة */}
        <Wave animated className="absolute inset-x-0 bottom-0 text-paper" />
      </section>

      {/* شريط كلمات متحرك */}
      <Marquee
        className="border-b border-line bg-paper py-6 text-3xl font-bold text-ink md:text-5xl"
        words={[c.shortName, ...new Set(featured.map((p) => p.type)), c.city, "تشطيب حديث", "مداخل مستقلة", "استثمار آمن"]}
      />

      {/* عقارات مميزة */}
      {c.sections.featured && featured.length > 0 && (
        <section className="container-x py-20">
          <div className="reveal flex items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-3 text-sm font-bold text-sand-dark">
                <span className="draw-line inline-block h-0.5 w-10 bg-sand" />
                {c.featuredLabel}
              </p>
              <h2 className="mt-2 text-3xl font-bold md:text-5xl">{c.featuredTitle}</h2>
            </div>
            <Link href="/properties" className="text-sm font-bold text-ink-soft hover:text-sand-dark">
              عرض كل العقارات ←
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                <p className="flex items-center gap-3 text-sm font-bold text-sand-dark">
                  <span className="draw-line inline-block h-0.5 w-10 bg-sand" />
                  {c.servicesLabel}
                </p>
                <h2 className="mt-2 text-3xl font-bold md:text-5xl">{c.servicesTitle}</h2>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {c.services.map((s, i) => (
                  <div
                    key={i}
                    className="reveal group relative overflow-hidden rounded-2xl border border-line bg-white p-6 transition duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-2xl"
                  >
                    {/* خلفية بلون الهوية تطلع من تحت عند المرور */}
                    <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-t from-ink to-ink-soft transition-transform duration-500 ease-out group-hover:scale-y-100" />
                    <span className="relative block text-5xl font-bold text-sand-dark/30 transition group-hover:text-glow [-webkit-text-stroke:1px_currentColor]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="relative mt-3 text-lg font-bold transition group-hover:text-white">{s.title}</h3>
                    <p className="relative mt-2 text-sm leading-7 text-ink-soft transition group-hover:text-white/75">{s.text}</p>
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
        <div className="hue-flow reveal relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-l from-ink via-ink-soft to-ink p-10 text-white md:flex-row md:items-center md:p-14">
          {c.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cld(c.logo, "f_auto,q_auto,w_600")} alt="" aria-hidden className="chevron-drift pointer-events-none absolute -bottom-10 left-10 w-72 opacity-10" />
          )}
          <div className="relative">
            <h2 className="text-3xl font-bold md:text-4xl">{c.ctaTitle}</h2>
            <p className="mt-3 text-white/70">{c.ctaText}</p>
          </div>
          <a
            href={whatsappLink(c.whatsapp, "السلام عليكم، عندي عقار وأبغى أعرضه عندكم")}
            target="_blank"
            rel="noopener"
            className="shine relative rounded-full bg-sand px-8 py-3 font-bold text-on-sand transition hover:scale-105 hover:bg-white hover:text-ink"
          >
            {c.ctaButton}
          </a>
        </div>
      </section>
      )}
    </>
  );
}
