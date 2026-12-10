import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import { getFeaturedProperties } from "@/lib/properties";
import { site, whatsappLink } from "@/lib/site";

export const revalidate = 60;

const types = ["فيلا", "شقة", "دور", "أرض", "مكتب", "محل"];

const services = [
  { title: "بيع العقارات", text: "نسوّق عقارك باحترافية ونوصله للمشتري المناسب بأفضل سعر." },
  { title: "التأجير", text: "نلقى لك المستأجر الموثوق ونتابع العقود والتحصيل." },
  { title: "إدارة الأملاك", text: "نهتم بعقارك من الصيانة إلى التقارير الدورية، وأنت مرتاح." },
  { title: "التقييم والاستشارة", text: "نقيّم عقارك بناءً على بيانات السوق الفعلية ونساعدك في القرار." },
];

const stats = [
  { value: "+500", label: "عقار تم تسويقه" },
  { value: "+1200", label: "عميل راضٍ" },
  { value: "+10", label: "سنوات خبرة" },
];

export default async function Home() {
  const featured = await getFeaturedProperties();

  return (
    <>
      {/* الواجهة الرئيسية */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, #c8a96a55, transparent 40%), radial-gradient(circle at 80% 80%, #3d4f6388, transparent 45%)",
          }}
        />
        <div className="container-x relative py-24 md:py-32">
          <p className="text-sm font-bold tracking-wide text-sand">{site.name}</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight md:text-6xl">{site.tagline}</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">{site.description}</p>

          {/* بحث سريع: فورم عادي بدون جافاسكربت */}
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
        </div>
      </section>

      {/* عقارات مميزة */}
      <section className="container-x py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-sand-dark">عقارات مختارة</p>
            <h2 className="mt-2 text-3xl font-bold">أبرز العروض</h2>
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

      {/* الخدمات */}
      <section className="border-y border-line bg-white py-20">
        <div className="container-x">
          <p className="text-sm font-bold text-sand-dark">خدماتنا</p>
          <h2 className="mt-2 text-3xl font-bold">كل اللي تحتاجه في مكان واحد</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-line p-6">
                <span className="text-sm font-bold text-sand-dark">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink-soft">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* أرقام */}
      <section className="container-x grid gap-8 py-20 text-center sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-5xl font-bold text-sand-dark">{s.value}</p>
            <p className="mt-2 text-ink-soft">{s.label}</p>
          </div>
        ))}
      </section>

      {/* دعوة للتواصل */}
      <section className="container-x pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-ink p-10 text-white md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="text-3xl font-bold">عندك عقار تبي تبيعه أو تأجره؟</h2>
            <p className="mt-3 text-white/70">كلمنا الحين ونرد عليك خلال دقائق.</p>
          </div>
          <a
            href={whatsappLink("السلام عليكم، عندي عقار وأبغى أعرضه عندكم")}
            target="_blank"
            rel="noopener"
            className="rounded-full bg-sand px-8 py-3 font-bold text-ink transition hover:bg-white"
          >
            تواصل معنا
          </a>
        </div>
      </section>
    </>
  );
}
