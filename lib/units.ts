// وحدات النموذج الواحد (مثلاً 4 أدوار أرضية بنفس التصميم) وحالة كل وحدة
export const UNIT_STATUSES = ["متاح", "محجوز", "مباع"] as const;
export type UnitStatus = (typeof UNIT_STATUSES)[number];
export type Unit = { label: string; status: UnitStatus };

export function unitSummary(units: Unit[] | null | undefined) {
  const list = units ?? [];
  const count = (s: UnitStatus) => list.filter((u) => u.status === s).length;
  const available = count("متاح");
  const reserved = count("محجوز");
  const sold = count("مباع");
  // حالة النموذج كامل: إذا ما بقى متاح = محجوز أو مباع
  const overall: UnitStatus | null = !list.length ? null : available ? "متاح" : reserved ? "محجوز" : "مباع";
  return { total: list.length, available, reserved, sold, overall };
}

export const STATUS_STYLE: Record<UnitStatus, string> = {
  متاح: "bg-emerald-600 text-white",
  محجوز: "bg-amber-500 text-white",
  مباع: "bg-red-700 text-white",
};
