import Link from "next/link";
import { nav, whatsappLink } from "@/lib/site";
import { getContent } from "@/lib/content";

export default async function Header() {
  const site = await getContent();
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 text-white backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="grid size-9 place-items-center rounded-lg bg-sand text-ink">{site.shortName.charAt(0)}</span>
          {site.shortName}
        </Link>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-white/80 transition hover:text-sand">
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={whatsappLink(site.whatsapp, "السلام عليكم، أبغى أستفسر عن عقار")}
          target="_blank"
          rel="noopener"
          className="hidden rounded-full bg-sand px-5 py-2 text-sm font-bold text-ink transition hover:bg-white md:inline-block"
        >
          تواصل واتساب
        </a>

        {/* قائمة الجوال بدون جافاسكربت */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer rounded-lg border border-white/20 px-3 py-1.5 text-sm">القائمة</summary>
          <nav className="absolute left-0 mt-2 flex w-48 flex-col rounded-xl bg-white p-2 text-ink shadow-xl">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-lg px-3 py-2 hover:bg-paper">
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
