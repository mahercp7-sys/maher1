import Image from "next/image";
import Link from "next/link";
import type { Slide } from "@/lib/content";

// صور حقيقية تتقلب في الواجهة: تكبير بطيء وحركة (Ken Burns) + تلاشي ناعم بين الصور
// CSS بحت بدون جافاسكربت: الحركة ما تأثر على سرعة الموقع
export default function HeroSlides({ slides, interval }: { slides: Slide[]; interval: number }) {
  const n = slides.length;
  const D = interval; // مدة كل صورة
  const F = 1.4; // مدة التلاشي
  const T = n * D; // الدورة كاملة
  const p = (s: number) => `${((s / T) * 100).toFixed(3)}%`;

  // حركتين: وحدة تكبّر وتتحرك يمين، والثانية يسار، بالتناوب
  const css =
    n > 1
      ? `@keyframes hs-fade{0%{opacity:0;visibility:hidden}${p(F)}{opacity:1;visibility:visible}${p(D)}{opacity:1;visibility:visible}${p(D + F)}{opacity:0;visibility:hidden}100%{opacity:0;visibility:hidden}}
@keyframes hs-kb-a{0%{transform:scale(1.02) translate3d(0,0,0)}${p(D + F)}{transform:scale(1.16) translate3d(-2%,-1%,0)}100%{transform:scale(1.16) translate3d(-2%,-1%,0)}}
@keyframes hs-kb-b{0%{transform:scale(1.16) translate3d(2%,1%,0)}${p(D + F)}{transform:scale(1.02) translate3d(0,0,0)}100%{transform:scale(1.02) translate3d(0,0,0)}}
.hs-slide{opacity:0;visibility:hidden;animation:hs-fade ${T}s linear infinite}
.hs-img{animation:hs-kb-a ${T}s linear infinite}
.hs-slide:nth-child(even) .hs-img{animation-name:hs-kb-b}
@media (prefers-reduced-motion:reduce){.hs-slide,.hs-img{animation:none!important}.hs-slide:first-child{opacity:1;visibility:visible}}`
      : `@keyframes hs-kb{from{transform:scale(1.02)}to{transform:scale(1.14)}}.hs-img{animation:hs-kb 20s ease-in-out infinite alternate}`;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {slides.map((s, i) => (
        <div
          key={i}
          className="hs-slide absolute inset-0"
          style={n > 1 ? { animationDelay: `${i * D - F}s` } : undefined}
        >
          <div aria-hidden className="hs-img absolute inset-0" style={n > 1 ? { animationDelay: `${i * D - F}s` } : undefined}>
            <Image
              src={s.image}
              alt=""
              fill
              sizes="100vw"
              priority={i === 0}
              loading={i === 0 ? undefined : "lazy"}
              className="object-cover"
            />
          </div>
          {/* اسم المكان + حقوق الصورة */}
          {(s.title || s.credit) && (
            <div className="absolute bottom-16 left-5 z-[1] text-left md:bottom-24 md:left-8" dir="rtl">
              {s.title &&
                (s.href ? (
                  <Link
                    href={s.href}
                    className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-sand px-5 py-2 text-sm font-bold text-on-sand shadow-lg transition hover:bg-white hover:text-ink"
                  >
                    <span className="size-2 animate-pulse rounded-full bg-current" />
                    {s.title}
                    <span aria-hidden>←</span>
                  </Link>
                ) : (
                  <p className="inline-flex items-center gap-2 rounded-full bg-black/35 px-4 py-1.5 text-sm font-bold text-white backdrop-blur">
                    <span className="size-2 rounded-full bg-sand" />
                    {s.title}
                  </p>
                ))}
              {s.credit && <p className="mt-1 px-2 text-[10px] text-white/55">تصوير: {s.credit}</p>}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
