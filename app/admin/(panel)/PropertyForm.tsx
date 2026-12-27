"use client";

import { useActionState } from "react";
import { saveProperty } from "../actions";
import ImageUploader from "./ImageUploader";
import UnitsEditor from "./UnitsEditor";
import type { Unit } from "@/lib/units";
import { PROPERTY_TYPES } from "@/lib/properties";

export type EditableProperty = {
  id: number;
  slug: string;
  title: string;
  type: string;
  purpose: string;
  city: string;
  district: string;
  price: number;
  area: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  image: string | null;
  images: string[] | null;
  featured: boolean;
  published: boolean;
  description: string;
  features: string[];
  units: Unit[] | null;
  location: string | null;
};

const field = "w-full rounded-xl border border-line bg-white px-4 py-3";
const label = "mb-1 block text-sm font-bold";

export default function PropertyForm({ property: p }: { property?: EditableProperty }) {
  const [state, action, pending] = useActionState(saveProperty, undefined);
  const initialImages = p?.images?.length ? p.images : p?.image ? [p.image] : [];

  return (
    <form action={action} className="space-y-8">
      {p && <input type="hidden" name="id" value={p.id} />}

      <section>
        <h2 className="mb-3 font-bold">الصور</h2>
        <ImageUploader initial={initialImages} />
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={label}>عنوان العقار</label>
          <input name="title" required defaultValue={p?.title} className={field} placeholder="مثال: فيلا مودرن بحي النرجس" />
        </div>
        <div>
          <label className={label}>النوع</label>
          <select name="type" defaultValue={p?.type ?? "فيلا"} className={field}>
            {PROPERTY_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={label}>الغرض</label>
          <select name="purpose" defaultValue={p?.purpose ?? "بيع"} className={field}>
            <option value="بيع">للبيع</option>
            <option value="إيجار">للإيجار (السعر سنوي)</option>
          </select>
        </div>
        <div>
          <label className={label}>المدينة</label>
          <input name="city" defaultValue={p?.city ?? "جدة"} className={field} />
        </div>
        <div>
          <label className={label}>الحي (اختياري)</label>
          <input name="district" defaultValue={p?.district} className={field} />
        </div>
        <div>
          <label className={label}>السعر (ريال)</label>
          <input name="price" required inputMode="numeric" defaultValue={p?.price} className={field} />
        </div>
        <div>
          <label className={label}>المساحة م² (اختياري)</label>
          <input name="area" inputMode="numeric" defaultValue={p?.area ?? ""} className={field} />
        </div>
        <div>
          <label className={label}>عدد الغرف</label>
          <input name="bedrooms" inputMode="numeric" defaultValue={p?.bedrooms ?? ""} className={field} placeholder="اتركه فاضي للأراضي والمحلات" />
        </div>
        <div>
          <label className={label}>دورات المياه</label>
          <input name="bathrooms" inputMode="numeric" defaultValue={p?.bathrooms ?? ""} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label className={label}>الوصف</label>
          <textarea name="description" rows={4} defaultValue={p?.description} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label className={label}>المميزات</label>
          <textarea
            name="features"
            rows={3}
            defaultValue={p?.features?.join("\n")}
            className={field}
            placeholder={"كل ميزة في سطر، مثال:\nمسبح\nمصعد\nملحق خارجي"}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-white/60 p-5">
        <h2 className="mb-1 font-bold">🏘️ الوحدات وحالتها</h2>
        <p className="mb-4 text-xs text-ink-soft">إذا عندك أكثر من وحدة بنفس التصميم (مثلاً 4 أدوار أرضية)، حدد عددها وحالة كل وحدة</p>
        <UnitsEditor initial={p?.units ?? []} />
      </section>

      <section>
        <label className={label}>📍 موقع العقار (رابط Google Maps)</label>
        <input name="location" dir="ltr" defaultValue={p?.location ?? ""} className={field} placeholder="https://maps.app.goo.gl/..." />
        <p className="mt-1 text-xs text-ink-soft">من خرائط Google: اضغط على الموقع ← مشاركة ← نسخ الرابط</p>
      </section>

      <section className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="published" defaultChecked={p?.published ?? true} className="size-5" />
          منشور في الموقع
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="featured" defaultChecked={p?.featured ?? false} className="size-5" />
          يظهر في الرئيسية (مميز)
        </label>
      </section>

      <details className="text-sm">
        <summary className="cursor-pointer text-ink-soft">إعدادات متقدمة</summary>
        <div className="mt-3 max-w-md">
          <label className={label}>رابط العقار (حروف إنجليزية)</label>
          <input name="slug" dir="ltr" defaultValue={p?.slug} className={field} placeholder="villa-al-narjis" />
          <p className="mt-1 text-xs text-ink-soft">اختياري: إذا تركته فاضي ينسوى تلقائياً</p>
        </div>
      </details>

      {state?.error && <p className="rounded-xl bg-red-50 p-4 text-red-700">{state.error}</p>}

      <button
        disabled={pending}
        className="rounded-full bg-ink px-10 py-3 font-bold text-white hover:bg-ink-soft disabled:opacity-60"
      >
        {pending ? "جاري الحفظ..." : "حفظ"}
      </button>
    </form>
  );
}
