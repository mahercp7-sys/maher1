import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getContent } from "@/lib/content";
import "./globals.css";

const font = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-arabic",
});

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: { default: `${c.name} | ${c.heroTitle}`, template: `%s | ${c.name}` },
    description: c.description,
    openGraph: {
      locale: "ar_SA",
      siteName: c.name,
      type: "website",
      ...(c.heroImage && { images: [c.heroImage.replace("/upload/", "/upload/f_auto,q_auto,c_fill,w_1200,h_630/")] }),
    },
  };
}

export const viewport: Viewport = { themeColor: "#0b1f33" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={font.variable}>
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
