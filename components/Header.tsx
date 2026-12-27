import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import { cld, getContent } from "@/lib/content";

export default async function Header() {
  const site = await getContent();
  const external = (href: string) => /^https?:\/\//.test(href);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 text-white backdrop-blur-md">
      {/* شريط تقدّم القراءة */}
      <div aria-hidden className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-l from-glow via-sand to-glow" />
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          {site.logo ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cld(site.logo, "f_auto,q_auto,h_96")}
                alt={site.name}
                fetchPriority="high"
                className="h-9 w-auto max-w-44 object-contain"
              />
              {site.showNameWithLogo && (
                <span className="border-s border-white/20 ps-3 text-base leading-tight">{site.shortName}</span>
              )}
            </>
          ) : (
            <>
              <span className="grid size-9 place-items-center rounded-lg bg-sand text-on-sand">{site.shortName.charAt(0)}</span>
              {site.shortName}
            </>
          )}
        </Link>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          {site.nav.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              target={external(item.href) ? "_blank" : undefined}
              className="nav-link text-white/80 transition hover:text-glow"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {site.headerButton.show && (
          <a
            href={whatsappLink(site.whatsapp, "السلام عليكم، أبغى أستفسر عن عقار")}
            target="_blank"
            rel="noopener"
            className="shine hidden rounded-full bg-sand px-5 py-2 text-sm font-bold text-on-sand transition hover:bg-white hover:text-ink md:inline-block"
          >
            {site.headerButton.text}
          </a>
        )}

        {/* قائمة الجوال بدون جافاسكربت */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer rounded-lg border border-white/20 px-3 py-1.5 text-sm">القائمة</summary>
          <nav className="absolute left-0 mt-2 flex w-48 flex-col rounded-xl bg-white p-2 text-ink shadow-xl">
            {site.nav.map((item, i) => (
              <Link key={i} href={item.href} className="rounded-lg px-3 py-2 hover:bg-paper">
                {item.label}
              </Link>
            ))}
            {site.headerButton.show && (
              <a
                href={whatsappLink(site.whatsapp)}
                target="_blank"
                rel="noopener"
                className="mt-1 rounded-lg bg-sand px-3 py-2 text-center font-bold text-on-sand"
              >
                {site.headerButton.text}
              </a>
            )}
          </nav>
        </details>
      </div>
    </header>
  );
}
