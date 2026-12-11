// تموج فاصل بين الأقسام: SVG خفيف جداً، لونه يتبع لون القسم اللي تحته
export default function Wave({
  className = "",
  flip = false,
  animated = false,
}: {
  className?: string;
  flip?: boolean;
  animated?: boolean;
}) {
  const path = "M0 40 C 150 80 350 0 600 40 C 850 80 1050 0 1200 40 L1200 80 L0 80 Z";
  return (
    <div aria-hidden dir="ltr" className={`pointer-events-none overflow-hidden leading-none ${flip ? "rotate-180" : ""} ${className}`}>
      <svg
        viewBox={animated ? "0 0 2400 80" : "0 0 1200 80"}
        preserveAspectRatio="none"
        className={`block h-10 md:h-16 ${animated ? "wave-drift w-[200%]" : "w-full"}`}
        fill="currentColor"
      >
        <path d={path} />
        {animated && <path d={path} transform="translate(1200 0)" />}
      </svg>
    </div>
  );
}
