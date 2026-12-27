import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const site = await getContent();
  return { title: "تواصل معنا", description: `تواصل مع ${site.name} في ${site.city}: اتصال، واتساب، وبريد إلكتروني.`, alternates: { canonical: "/contact" } };
}

export default async function ContactPage() {
  const site = await getContent();
  const cards = [
    { label: "واتساب", value: "راسلنا الحين", href: whatsappLink(site.whatsapp, "السلام عليكم") },
    { label: "الجوال", value: site.phone, href: `tel:${site.phone}`, ltr: true },
    ...(site.email ? [{ label: "البريد", value: site.email, href: `mailto:${site.email}` }] : []),
  ];

  return (
    <div className="container-x py-14">
      <h1 className="hero-in text-4xl font-bold">{site.contactTitle}</h1>
      <p className="hero-in hero-in-2 mt-3 text-ink-soft">{site.contactText}</p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener"
            className="reveal rounded-2xl border border-line bg-white p-8 transition hover:-translate-y-1 hover:border-sand hover:shadow-lg"
          >
            <p className="text-sm text-ink-soft">{c.label}</p>
            <p className="mt-2 text-xl font-bold" dir={"ltr" in c && c.ltr ? "ltr" : undefined}>
              {c.value}
            </p>
          </a>
        ))}
      </div>
      <p className="mt-10 text-ink-soft">العنوان: {site.address}</p>
    </div>
  );
}
