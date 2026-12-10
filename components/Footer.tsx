import Link from "next/link";
import { nav, site, whatsappLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold text-white">{site.name}</p>
          <p className="mt-3 text-sm leading-7">{site.description}</p>
          <p className="mt-3 text-xs text-white/50">{site.license}</p>
        </div>
        <div>
          <p className="mb-4 font-bold text-white">روابط سريعة</p>
          <ul className="space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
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
              <a href={whatsappLink()} className="hover:text-sand" target="_blank" rel="noopener">
                واتساب
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-sand">
                {site.email}
              </a>
            </li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {site.name}. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
