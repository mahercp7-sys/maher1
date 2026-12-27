"use client";

import { useState } from "react";
import { UNIT_STATUSES, STATUS_STYLE, type Unit } from "@/lib/units";

// تحديد عدد الوحدات وحالة كل وحدة (متاح / محجوز / مباع)
export default function UnitsEditor({ initial }: { initial: Unit[] }) {
  const [units, setUnits] = useState<Unit[]>(initial);
  const setCount = (n: number) =>
    setUnits((prev) => Array.from({ length: n }, (_, i) => prev[i] ?? { label: `وحدة ${i + 1}`, status: "متاح" }));
  const update = (i: number, patch: Partial<Unit>) => setUnits((prev) => prev.map((u, j) => (j === i ? { ...u, ...patch } : u)));

  return (
    <div className="space-y-4">
      <input type="hidden" name="units" value={JSON.stringify(units)} />
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-sm font-bold">عدد الوحدات من هذا النموذج:</label>
        <select value={units.length} onChange={(e) => setCount(Number(e.target.value))} className="rounded-xl border border-line bg-white px-4 py-2">
          {Array.from({ length: 21 }, (_, n) => (
            <option key={n} value={n}>
              {n === 0 ? "بدون (وحدة واحدة)" : n}
            </option>
          ))}
        </select>
      </div>
      {units.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {units.map((u, i) => (
            <div key={i} className="rounded-2xl border border-line bg-white p-3">
              <input
                value={u.label}
                onChange={(e) => update(i, { label: e.target.value })}
                className="mb-2 w-full rounded-lg border border-line px-3 py-1.5 text-sm font-bold"
              />
              <div className="flex gap-1">
                {UNIT_STATUSES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => update(i, { status: s })}
                    className={`flex-1 rounded-lg px-2 py-1.5 text-xs font-bold ${u.status === s ? STATUS_STYLE[s] : "bg-paper text-ink-soft hover:bg-sand/20"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
