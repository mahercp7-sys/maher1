// شريط كلمات يمشي بلا نهاية (نسختين ورا بعض عشان الحركة ما تنقطع)
export default function Marquee({ words, className = "" }: { words: string[]; className?: string }) {
  const row = (hidden?: boolean) => (
    <div aria-hidden={hidden} className="flex shrink-0 items-center gap-10 pe-10">
      {words.map((w, i) => (
        <span key={i} className="flex items-center gap-10">
          <span className={i % 2 ? "text-outline" : ""}>{w}</span>
          <svg viewBox="0 0 24 12" className="h-4 w-8 shrink-0 fill-current opacity-60" aria-hidden>
            <path d="M0 0h6l6 6 6-6h6L12 12z" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee overflow-hidden ${className}`} dir="ltr">
      <div className="marquee-track flex">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
