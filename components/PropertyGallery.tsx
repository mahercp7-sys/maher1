"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import BrandMark from "./BrandMark";

// معرض صور العقار: الصورة الكبيرة + المصغرات، والضغط يفتح عارض بملء الشاشة
// العارض: أسهم، كيبورد (← → Esc)، سحب بالإصبع في الجوال، وهوية الشركة على كل صورة
export default function PropertyGallery({
  images,
  title,
  brand,
}: {
  images: string[];
  title: string;
  brand: { logo: string | null; name: string } | null;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const touch = useRef<number | null>(null);
  const n = images.length;

  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      // الموقع عربي: السهم اليسار = التالي
      if (e.key === "ArrowLeft") go(1);
      if (e.key === "ArrowRight") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  if (!n) return null;

  return (
    <>
      {/* الصورة الكبيرة */}
      <button
        type="button"
        onClick={() => setOpen(0)}
        className="hero-in group relative mt-6 block aspect-[16/9] w-full overflow-hidden rounded-3xl md:aspect-[16/7]"
        aria-label="عرض الصور"
      >
        <Image src={images[0]} alt={title} fill priority sizes="100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
        {brand && <BrandMark logo={brand.logo} name={brand.name} />}
        <span className="absolute left-4 top-4 rounded-full bg-black/45 px-4 py-1.5 text-xs font-bold text-white backdrop-blur md:left-6 md:top-6">
          {n} صورة · اضغط للعرض
        </span>
      </button>

      {/* المصغرات */}
      {n > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setOpen(i)}
              className="group relative aspect-square overflow-hidden rounded-xl ring-sand transition hover:ring-2"
              aria-label={`صورة ${i + 1}`}
            >
              <Image
                src={src}
                alt={`${title} - صورة ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 12vw, (min-width: 640px) 16vw, 25vw"
                className="object-cover transition duration-500 group-hover:scale-110"
              />
            </button>
          ))}
        </div>
      )}

      {/* العارض بملء الشاشة */}
      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex flex-col bg-ink/95 backdrop-blur-sm"
          onClick={() => setOpen(null)}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current === null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 50) go(dx > 0 ? 1 : -1);
            touch.current = null;
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 text-white">
            <p className="text-sm font-bold">
              <span className="text-glow">{open + 1}</span> / {n}
            </p>
            <p className="hidden truncate px-4 text-sm text-white/70 sm:block">{title}</p>
            <button type="button" onClick={() => setOpen(null)} className="rounded-full px-3 py-1 text-2xl leading-none hover:bg-white/10" aria-label="إغلاق">
              ×
            </button>
          </div>

          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            <div key={open} className="lb-in absolute inset-0 mx-auto max-w-6xl px-2 md:px-16">
              <div className="relative h-full overflow-hidden rounded-2xl">
                <Image src={images[open]} alt={`${title} - صورة ${open + 1}`} fill sizes="100vw" className="object-contain" />
                {brand && (
                  <div className="pointer-events-none absolute bottom-3 left-3 rounded-xl bg-ink/50 px-3 py-2 backdrop-blur">
                    {brand.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={brand.logo} alt="" className="h-6 w-auto" />
                    ) : (
                      <span className="text-sm font-bold text-white">{brand.name}</span>
                    )}
                  </div>
                )}
              </div>
            </div>
            {n > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-sand hover:text-on-sand md:right-4"
                  aria-label="السابقة"
                >
                  ›
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-sand hover:text-on-sand md:left-4"
                  aria-label="التالية"
                >
                  ‹
                </button>
              </>
            )}
          </div>

          {/* شريط المصغرات */}
          <div className="flex justify-center gap-2 overflow-x-auto px-4 py-4" onClick={(e) => e.stopPropagation()}>
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setOpen(i)}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition ${i === open ? "ring-2 ring-sand" : "opacity-50 hover:opacity-100"}`}
                aria-label={`صورة ${i + 1}`}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
