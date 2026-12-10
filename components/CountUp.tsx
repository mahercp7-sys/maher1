"use client";

import { useEffect, useRef, useState } from "react";

// يعد الرقم من صفر لما يوصل له الزائر (مثل "+500" أو "1,200" أو "15 سنة")
export default function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const match = value.match(/^(\D*)([\d٠-٩][\d٠-٩,.]*)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!match || !ref.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const [, prefix, rawNum, suffix] = match;
    const arabic = /[٠-٩]/.test(rawNum);
    const target = Number(rawNum.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/,/g, ""));
    const grouped = rawNum.includes(",");
    const fmt = (n: number) => {
      let s = grouped ? n.toLocaleString("en-US") : String(n);
      if (arabic) s = s.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);
      return `${prefix}${s}${suffix}`;
    };

    const el = ref.current;
    // لو الرقم ظاهر أصلاً في الشاشة (مثلاً بعد تحديث الصفحة في نصها) ما نعيده
    const rect = el.getBoundingClientRect();
    if (rect.top < innerHeight && rect.bottom > 0) return;

    setDisplay(fmt(0));
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(fmt(Math.round(target * eased)));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
