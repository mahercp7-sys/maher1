import type { Metadata } from "next";
import { getContent } from "@/lib/content";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return { title: "من نحن", description: (await getContent()).description };
}

const values = [
  { title: "الثقة", text: "نتعامل بشفافية كاملة في الأسعار والعقود والتفاصيل." },
  { title: "الخبرة", text: "نعرف السوق والأحياء ونعطيك رأي مبني على أرقام حقيقية." },
  { title: "السرعة", text: "نرد عليك بسرعة ونختصر عليك وقت البحث والإجراءات." },
];

export default async function AboutPage() {
  const site = await getContent();
  return (
    <div className="container-x py-14">
      <p className="text-sm font-bold text-sand-dark">من نحن</p>
      <h1 className="mt-2 text-4xl font-bold">{site.name}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-9 text-ink-soft">
        {site.description} نخدم عملاءنا في {site.city} وما حولها، ونهدف إلى تجربة عقارية سهلة
        وواضحة من أول اتصال إلى توقيع العقد.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {values.map((v) => (
          <div key={v.title} className="rounded-2xl border border-line bg-white p-8">
            <h2 className="text-xl font-bold">{v.title}</h2>
            <p className="mt-3 leading-7 text-ink-soft">{v.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
