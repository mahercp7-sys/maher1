import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import { cld, getContent } from "@/lib/content";
import Wave from "./Wave";

const socialLabels = { x: "إكس", instagram: "إنستقرام", snapchat: "سناب شات", tiktok: "تيك توك" } as const;

export default async function Footer() {
  const site = await getContent();
  const socials = (Object.keys(socialLabels) as (keyof typeof socialLabels)[]).filter((k) => site.social[k]);

  return (
    <>
    <Wave className="text-ink" />
    <footer className="bg-ink text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div>
          {site.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cld(site.logo, "f_auto,q_auto,h_112")}
              alt=""
              loading="lazy"
              className="mb-4 h-14 w-auto max-w-48 object-contain"
            />
          )}
          <p className="text-xl font-bold text-white">{site.name}</p>
          <p className="mt-3 text-sm leading-7">{site.description}</p>
          {site.license && <p className="mt-3 text-xs text-white/50">{site.license}</p>}
          {socials.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {socials.map((k) => (
                <a
                  key={k}
                  href={site.social[k]}
                  target="_blank"
                  rel="noopener"
                  className="rounded-full border border-white/20 px-3 py-1 text-xs hover:border-sand hover:text-sand"
                >
                  {socialLabels[k]}
                </a>
              ))}
            </div>
          )}
        </div>
        <div>
          <p className="mb-4 font-bold text-white">روابط سريعة</p>
          <ul className="space-y-2 text-sm">
            {site.nav.map((item, i) => (
              <li key={i}>
                <Link href={item.href} className="hover:text-sand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 font-bold text-white">تواصل معنا</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={`tel:${site.phone}`} className="hover:text-sand" dir="ltr">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={whatsappLink(site.whatsapp)} className="hover:text-sand" target="_blank" rel="noopener">
                واتساب
              </a>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-sand">
                  {site.email}
                </a>
              </li>
            )}
            <li>{site.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {site.name}. جميع الحقوق محفوظة.
      </div>
    </footer>
    </>
  );
}
