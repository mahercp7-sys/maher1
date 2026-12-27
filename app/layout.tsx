import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BrandFont from "@/components/BrandFont";
import RevealScript from "@/components/RevealScript";
import { cld, getContent, isHex, themeVars } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// خط احتياطي (يظهر لو ما فيه خط هوية مرفوع، أو لين يتحمّل)
const font = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-arabic",
});

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  const icon = c.icon ?? c.logo;
  const ogImage = c.heroSlides[0]?.image ?? c.heroImage;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${c.name} | عقارات للبيع والإيجار في ${c.city}`, template: `%s | ${c.name}` },
    description: c.description,
    applicationName: c.name,
    keywords: [c.name, c.shortName, "سقف", "سقف العقارية", "SOQOF", `عقارات ${c.city}`, `عقار للبيع في ${c.city}`, `دور للبيع في ${c.city}`, `ملحق للبيع في ${c.city}`, `شقق للبيع في ${c.city}`, "مكتب عقار", "وسيط عقاري"],
    alternates: { canonical: "/" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    ...(c.googleVerification && { verification: { google: c.googleVerification } }),
    twitter: { card: "summary_large_image" },
    ...(icon && {
      icons: {
        icon: cld(icon, "f_png,c_pad,w_64,h_64,b_transparent"),
        apple: cld(icon, "f_png,c_pad,w_180,h_180,b_white"),
      },
    }),
    openGraph: {
      locale: "ar_SA",
      siteName: c.name,
      type: "website",
      url: "/",
      title: `${c.name} | عقارات للبيع والإيجار في ${c.city}`,
      description: c.description,
      ...(ogImage && { images: [cld(ogImage, "f_jpg,q_auto,c_fill,w_1200,h_630")] }),
    },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const { colors } = await getContent();
  return { themeColor: isHex(colors.primary) ? colors.primary : "#0b1f33" };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const c = await getContent();
  return (
    <html lang="ar" dir="rtl" className={font.variable} style={themeVars(c)} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <BrandFont c={c} />
        <RevealScript />
      </head>
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <script
          type="application/ld+json"
          // بيانات منظمة: تعرّف Google على الشركة (الاسم، المدينة، التواصل)
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              name: c.name,
              alternateName: ["SOQOF", c.shortName].filter(Boolean),
              url: SITE_URL,
              description: c.description,
              ...(c.footerLogo && { logo: cld(c.footerLogo, "f_png,w_512") }),
              ...(c.phone && { telephone: c.phone }),
              ...(c.email && { email: c.email }),
              address: { "@type": "PostalAddress", addressLocality: c.city, addressCountry: "SA", streetAddress: c.address },
              areaServed: c.city,
            }).replace(/</g, "\\u003c"),
          }}
        />
        <Footer />
      </body>
    </html>
  );
}
