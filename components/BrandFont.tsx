import type { SiteContent } from "@/lib/content";

const format = (url: string) =>
  url.endsWith(".woff2") ? "woff2" : url.endsWith(".woff") ? "woff" : url.endsWith(".otf") ? "opentype" : "truetype";

const mime = (url: string) => {
  const f = format(url);
  return f === "truetype" ? "font/ttf" : f === "opentype" ? "font/otf" : `font/${f}`;
};

// نقبل روابط Cloudinary بس (حماية من إدخال أي شي غريب في الـ CSS)
const safe = (url: string | null): url is string => !!url && /^https:\/\/res\.cloudinary\.com\/[^"'()\s<>]+$/.test(url);

// خط الهوية من Cloudinary: يتحمّل مسبقاً (preload) ويظهر النص فوراً بالخط الاحتياطي لين يوصل (swap)
export default function BrandFont({ c }: { c: SiteContent }) {
  const regular = c.fontRegular;
  if (!safe(regular)) return null;
  const bold = safe(c.fontBold) ? c.fontBold : null;

  const faces = [
    { url: regular, weight: "100 500" },
    { url: bold ?? regular, weight: "600 900" },
  ];
  const css = faces
    .map(
      (f) =>
        `@font-face{font-family:"BrandFont";src:url("${f.url}") format("${format(f.url)}");font-weight:${f.weight};font-display:swap}`,
    )
    .join("");

  return (
    <>
      <link rel="preload" href={regular} as="font" type={mime(regular)} crossOrigin="anonymous" />
      {bold && <link rel="preload" href={bold} as="font" type={mime(bold)} crossOrigin="anonymous" />}
      <style dangerouslySetInnerHTML={{ __html: css }} />
    </>
  );
}
