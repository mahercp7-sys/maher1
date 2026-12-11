import type { CSSProperties, ReactNode } from "react";
import type { JeddahSettings, LandmarkId } from "@/lib/jeddah";

// مشهد بحر جدة: رسم SVG خفيف (بدون صور ولا جافاسكربت) + أمواج متحركة بـ CSS
// المعالم: نافورة الملك فهد، مسجد الرحمة، الأبراج، ملعب الجوهرة، باب مكة، بيوت البلد بالرواشين

const BASE = 232; // خط الشاطئ
const SIL = "var(--jd-sil)";
const WOOD = "var(--jd-wood)";
const BG = "var(--color-ink)";

// شرفات (مثلثات صغيرة أعلى المباني التاريخية)
const merlons = (x: number, w: number, y: number) => {
  let d = "";
  for (let i = x + 2; i + 6 <= x + w - 2; i += 11) d += `M${i} ${y}h6v-6h-6z`;
  return d;
};

// روشان: نافذة خشبية بارزة
const Roshan = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <g>
    <path d={`M${x - 3} ${y}h${w + 6}l-3 -5h${-w}z`} fill={WOOD} />
    <rect x={x} y={y} width={w} height={h} fill={WOOD} />
    {Array.from({ length: Math.floor(h / 6) }, (_, i) => (
      <rect key={i} x={x + 2} y={y + 3 + i * 6} width={w - 4} height={1.4} fill={BG} opacity={0.45} />
    ))}
  </g>
);

// نوافذ مضاءة بشكل ثابت (نفس الشكل كل مرة)
function windows(x: number, y: number, w: number, h: number, seed: number) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const out: ReactNode[] = [];
  for (let yy = y + 8; yy < h + y - 6; yy += 11) {
    for (let xx = x + 5; xx < x + w - 5; xx += 9) {
      const r = rnd();
      if (r > 0.42) continue;
      out.push(
        <rect
          key={`${xx}-${yy}`}
          x={xx}
          y={yy}
          width={4}
          height={5}
          fill="var(--color-glow)"
          opacity={0.55}
          className={r < 0.1 ? "jd-tw" : undefined}
          style={r < 0.1 ? { animationDelay: `${(r * 60).toFixed(1)}s` } : undefined}
        />,
      );
    }
  }
  return out;
}

const houses = [
  { x: 1145, w: 66, top: 128, r: [[1155, 148, 18, 30], [1183, 148, 18, 30], [1155, 192, 18, 26], [1183, 192, 18, 26]] },
  { x: 1216, w: 58, top: 96, r: [[1228, 112, 34, 72]] },
  { x: 1279, w: 82, top: 140, r: [[1290, 158, 22, 28], [1326, 158, 22, 28], [1290, 198, 58, 20]] },
  { x: 1366, w: 64, top: 112, r: [[1376, 128, 44, 34], [1376, 178, 44, 30]] },
];

function Mosque() {
  return (
    <>
      <rect x={176} y={226} width={140} height={8} fill={SIL} />
      <rect x={192} y={196} width={104} height={30} fill={SIL} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${202 + i * 24} 226v-14a8 8 0 0 1 16 0v14z`} fill={BG} opacity={0.7} />
      ))}
      <path d="M216 196Q244 146 272 196z" fill={SIL} />
      <path d="M196 196Q206 180 216 196zM272 196Q282 180 292 196z" fill={SIL} />
      <rect x={243} y={144} width={2} height={12} fill={SIL} />
      <rect x={300} y={140} width={10} height={86} fill={SIL} />
      <rect x={297} y={168} width={16} height={4} fill={SIL} />
      <path d="M300 140L305 120L310 140z" fill={SIL} />
    </>
  );
}

const jawharaRibs = () => {
  const out: ReactNode[] = [];
  for (let x = 612; x <= 828; x += 18) {
    const t = (x - 596) / 248;
    const k = 2 * t * (1 - t);
    out.push(<rect key={x} x={x - 1} y={186 - k * 68} width={2} height={k * 50} fill={BG} opacity={0.4} />);
  }
  return out;
};

const PARTS: Record<LandmarkId, { label: [number, number]; draw: () => ReactNode }> = {
  fountain: {
    label: [92, 22],
    draw: () => (
      <g className="jd-jet">
        <path d="M89 246C88 170 88 100 91 34C94 100 95 170 95 246z" fill="#fff" opacity={0.75} />
        {/* رذاذ يتساقط من القمة */}
        <path d="M91 32C80 34 72 50 70 74C69 92 72 112 74 128C76 104 80 72 91 46z" fill="#fff" opacity={0.28} />
        <path d="M91 32C102 34 110 50 112 74C113 92 110 112 108 128C106 104 102 72 91 46z" fill="#fff" opacity={0.22} />
        {[[80, 60], [104, 66], [76, 100], [108, 104], [84, 136], [100, 140]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={1.6} fill="#fff" opacity={0.4} />
        ))}
      </g>
    ),
  },
  mosque: {
    label: [246, 108],
    draw: () => (
      <>
        <Mosque />
        {/* انعكاس المسجد على الماء */}
        <g transform="translate(0 468) scale(1 -1)" opacity={0.18}>
          <Mosque />
        </g>
      </>
    ),
  },
  towers: {
    label: [470, 90],
    draw: () => (
      <>
        <rect x={312} y={128} width={34} height={104} fill={SIL} />
        <path d="M352 232V86L394 70V232z" fill={SIL} />
        <path d="M402 232L414 70L420 26L426 70L438 232z" fill={SIL} />
        <path d="M446 232V112Q466 96 486 112V232z" fill={SIL} />
        <rect x={492} y={146} width={48} height={86} fill={SIL} />
        <rect x={902} y={136} width={38} height={96} fill={SIL} />
        <path d="M946 232V104L986 128V232z" fill={SIL} />
        {windows(312, 128, 34, 104, 3)}
        {windows(352, 86, 42, 146, 7)}
        {windows(446, 112, 40, 120, 11)}
        {windows(492, 146, 48, 86, 13)}
        {windows(902, 136, 38, 96, 17)}
        {windows(946, 128, 40, 104, 19)}
        <rect x={419} y={18} width={2} height={10} fill="var(--color-sand)" className="jd-tw" />
      </>
    ),
  },
  jawhara: {
    label: [720, 108],
    draw: () => (
      <>
        <path d="M565 232Q578 196 616 184H824Q862 196 875 232z" fill={SIL} />
        <path d="M596 186Q720 118 844 186Q720 168 596 186z" fill={SIL} />
        {jawharaRibs()}
        <path d="M596 186Q720 168 844 186" stroke="var(--color-sand)" strokeWidth={3} fill="none" className="jd-glow" />
        <path d="M596 186Q720 118 844 186" stroke="var(--color-glow)" strokeWidth={1.5} fill="none" opacity={0.5} />
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={600 + i * 22} cy={210} r={1.8} fill="var(--color-glow)" opacity={0.6} />
        ))}
      </>
    ),
  },
  babMakkah: {
    label: [1061, 132],
    draw: () => (
      <>
        <rect x={1012} y={150} width={20} height={82} fill={SIL} />
        <rect x={1090} y={150} width={20} height={82} fill={SIL} />
        <rect x={1030} y={168} width={62} height={64} fill={SIL} />
        <path d={merlons(1012, 20, 150) + merlons(1090, 20, 150) + merlons(1030, 62, 168)} fill={SIL} />
        <rect x={1030} y={178} width={62} height={3} fill={WOOD} />
        <path d="M1048 232V200a13 13 0 0 1 26 0V232z" fill={BG} />
      </>
    ),
  },
  balad: {
    label: [1288, 80],
    draw: () => (
      <>
        {houses.map((h) => (
          <g key={h.x}>
            <rect x={h.x} y={h.top} width={h.w} height={BASE - h.top} fill={SIL} />
            <path d={merlons(h.x, h.w, h.top)} fill={SIL} />
            {h.r.map(([x, y, w, hh]) => (
              <Roshan key={`${x}-${y}`} x={x} y={y} w={w} h={hh} />
            ))}
          </g>
        ))}
      </>
    ),
  },
};

const ORDER: LandmarkId[] = ["towers", "jawhara", "babMakkah", "balad", "mosque", "fountain"];
const SPEED = { slow: "28s", normal: "17s", fast: "9s" };

// موجة تتكرر بدون انقطاع (عرضها ضعف الشاشة وتتحرك نصها)
function SeaWave({ d, className, fill, style }: { d: string; className: string; fill: string; style?: CSSProperties }) {
  return (
    <div aria-hidden dir="ltr" className={`absolute inset-x-0 bottom-0 overflow-hidden ${className}`} style={style}>
      <svg viewBox="0 0 2400 100" preserveAspectRatio="none" className="jd-wave block h-full w-[200%]" fill={fill}>
        <path d={d} />
        <path d={d} transform="translate(1200 0)" />
      </svg>
    </div>
  );
}

export default function JeddahScene({ s, image }: { s: JeddahSettings; image?: string | null }) {
  const vars = {
    "--jd-sil": s.skylineColor || "color-mix(in oklab, var(--color-ink) 72%, var(--color-glow))",
    "--jd-sea": s.seaColor || "color-mix(in oklab, var(--color-ink) 60%, var(--color-glow))",
    "--jd-wood": "color-mix(in oklab, var(--color-sand) 55%, var(--color-ink))",
    "--jd-speed": SPEED[s.speed] ?? SPEED.normal,
  } as CSSProperties;

  return (
    <div aria-hidden className="jd pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(160px,20.8vw,380px)]" style={vars}>
      <svg viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        {/* القمر */}
        <circle cx={200} cy={70} r={42} fill="var(--color-glow)" opacity={0.07} />
        <circle cx={200} cy={70} r={16} fill="var(--color-glow)" opacity={0.6} />
        {/* البحر والكورنيش */}
        <rect x={0} y={BASE} width={1440} height={68} fill="var(--jd-sea)" />
        <rect x={330} y={228} width={1110} height={6} fill={SIL} />
        {!image &&
          ORDER.filter((id) => s.landmarks[id]?.show).map((id) => (
            <g key={id} className="jd-in">
              {PARTS[id].draw()}
            </g>
          ))}
        {/* لمعة على سطح الماء */}
        {[
          [160, 250, 60],
          [520, 258, 90],
          [880, 248, 70],
          [1210, 262, 80],
        ].map(([x, y, w], i) => (
          <rect key={i} x={x} y={y} width={w} height={2} rx={1} fill="var(--color-glow)" className="jd-shine" style={{ animationDelay: `${i * 1.3}s` }} />
        ))}
        {!image && s.showNames && (
          <g className="max-md:hidden" fill="var(--color-glow)" fontSize={15} fontWeight={700} textAnchor="middle" opacity={0.85}>
            {ORDER.filter((id) => s.landmarks[id]?.show && s.landmarks[id].name).map((id) => (
              <text key={id} x={PARTS[id].label[0]} y={PARTS[id].label[1]}>
                {s.landmarks[id].name}
              </text>
            ))}
          </g>
        )}
      </svg>

      {/* صورة مخصصة للمعالم (لو رُفعت من لوحة التحكم) */}
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="jd-in absolute inset-x-0 bottom-[20%] mx-auto h-[75%] w-full object-contain object-bottom" />
      )}

      {/* ثلاث طبقات أمواج بسرعات مختلفة، الأخيرة بلون الصفحة */}
      <SeaWave
        className="h-[26%]"
        fill="color-mix(in oklab, var(--jd-sea) 75%, var(--color-glow))"
        style={{ opacity: 0.55 }}
        d="M0 45C150 15 450 75 600 45C750 15 1050 75 1200 45V100H0z"
      />
      <SeaWave className="jd-w2 h-[18%]" fill="var(--jd-sea)" d="M0 40C200 75 400 5 600 40C800 75 1000 5 1200 40V100H0z" />
      <SeaWave className="jd-w3 h-[10%]" fill="var(--color-paper)" d="M0 50C150 25 450 75 600 50C750 25 1050 75 1200 50V100H0z" />
    </div>
  );
}
