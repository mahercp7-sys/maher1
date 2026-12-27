import type { Metadata } from "next";
import { getContent } from "@/lib/content";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return { title: "من نحن", description: (await getContent()).description, alternates: { canonical: "/about" } };
}

export default async function AboutPage() {
  const site = await getContent();
  const text =
    site.aboutText ||
    `${site.description} نخدم عملاءنا في ${site.city} وما حولها، ونهدف إلى تجربة عقارية سهلة وواضحة من أول اتصال إلى توقيع العقد.`;

  return (
    <div className="container-x py-14">
      <p className="hero-in text-sm font-bold text-sand-dark">من نحن</p>
      <h1 className="hero-in hero-in-2 mt-2 text-4xl font-bold">{site.aboutTitle || site.name}</h1>
      <p className="hero-in hero-in-3 mt-6 max-w-3xl whitespace-pre-line text-lg leading-9 text-ink-soft">{text}</p>
      {site.values.length > 0 && (
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {site.values.map((v, i) => (
            <div key={i} className="reveal rounded-2xl border border-line bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl">
              <h2 className="text-xl font-bold">{v.title}</h2>
              <p className="mt-3 leading-7 text-ink-soft">{v.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
