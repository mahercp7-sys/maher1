// مشهد بحر جدة في الواجهة: كل الإعدادات تنعدل من لوحة التحكم وتنحفظ في Supabase
export const LANDMARKS = [
  { id: "fountain", name: "نافورة الملك فهد" },
  { id: "mosque", name: "مسجد الرحمة" },
  { id: "towers", name: "أبراج جدة" },
  { id: "jawhara", name: "ملعب الجوهرة المشعة" },
  { id: "babMakkah", name: "باب مكة" },
  { id: "balad", name: "جدة التاريخية" },
] as const;

export type LandmarkId = (typeof LANDMARKS)[number]["id"];

export type JeddahSettings = {
  show: boolean;
  showNames: boolean;
  speed: "slow" | "normal" | "fast";
  seaColor: string; // فاضي = من ألوان الهوية
  skylineColor: string; // فاضي = من ألوان الهوية
  landmarks: Record<LandmarkId, { show: boolean; name: string }>;
};

export const defaultJeddah: JeddahSettings = {
  show: true,
  showNames: false,
  speed: "normal",
  seaColor: "",
  skylineColor: "",
  landmarks: Object.fromEntries(LANDMARKS.map((l) => [l.id, { show: true, name: l.name }])) as JeddahSettings["landmarks"],
};

export function mergeJeddah(data?: Partial<JeddahSettings>): JeddahSettings {
  const d = defaultJeddah;
  return {
    ...d,
    ...data,
    landmarks: Object.fromEntries(
      LANDMARKS.map((l) => [l.id, { ...d.landmarks[l.id], ...data?.landmarks?.[l.id] }]),
    ) as JeddahSettings["landmarks"],
  };
}
