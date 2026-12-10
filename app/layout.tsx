import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BrandFont from "@/components/BrandFont";
import RevealScript from "@/components/RevealScript";
import { cld, getContent, isHex, themeVars } from "@/lib/content";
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
  return {
    title: { default: `${c.name} | ${c.heroTitle}`, template: `%s | ${c.name}` },
    description: c.description,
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
      ...(c.heroImage && { images: [cld(c.heroImage, "f_auto,q_auto,c_fill,w_1200,h_630")] }),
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
        <Footer />
      </body>
    </html>
  );
}
