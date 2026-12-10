"use client";

import { useActionState, useState } from "react";
import { saveContent } from "../../actions";
import ImageUploader from "../ImageUploader";
import type { SiteContent } from "@/lib/content";

const field = "w-full rounded-xl border border-line bg-white px-4 py-3";
const label = "mb-1 block text-sm font-bold";
const card = "rounded-2xl border border-line bg-white/60 p-6";

export default function ContentForm({ initial }: { initial: SiteContent }) {
  const [c, setC] = useState(initial);
  const [state, action, pending] = useActionState(saveContent, undefined);

  // أداة صغيرة لربط أي خانة نصية بالحالة
  const text = (key: keyof SiteContent, opts: { textarea?: boolean; ltr?: boolean; placeholder?: string } = {}) => {
    const props = {
      value: c[key] as string,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setC({ ...c, [key]: e.target.value }),
      className: field,
      dir: opts.ltr ? "ltr" : undefined,
      placeholder: opts.placeholder,
    };
    return opts.textarea ? <textarea rows={3} {...props} /> : <input {...props} />;
  };

  const setSocial = (k: keyof SiteContent["social"], v: string) => setC({ ...c, social: { ...c.social, [k]: v } });

  return (
    <form action={action} className="space-y-8">
      <input type="hidden" name="data" value={JSON.stringify(c)} />

      {/* الواجهة */}
      <section className={card}>
        <h2 className="mb-4 text-lg font-bold">الواجهة (أول شي يشوفه الزائر)</h2>
        <div className="grid gap-4">
          <div>
            <label className={label}>العنوان الكبير</label>
            {text("heroTitle")}
          </div>
          <div>
            <label className={label}>النص تحت العنوان</label>
            {text("heroText", { textarea: true })}
          </div>
          <div>
            <label className={label}>صورة الخلفية</label>
            <ImageUploader
              initial={c.heroImage ? [c.heroImage] : []}
              name="heroImage"
              max={1}
              hint="يفضّل صورة عرضية واضحة (مثل واجهة مبنى أو حي). اتركها فاضية للخلفية الكحلية."
            />
          </div>
        </div>
      </section>

      {/* العقارات المميزة */}
      <section className={card}>
        <h2 className="mb-4 text-lg font-bold">قسم العقارات المميزة</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>العنوان الصغير</label>
            {text("featuredLabel")}
          </div>
          <div>
            <label className={label}>العنوان</label>
            {text("featuredTitle")}
          </div>
        </div>
        <p className="mt-3 text-xs text-ink-soft">العقارات اللي تظهر هنا تختارها من صفحة العقار بعلامة &quot;مميز&quot;.</p>
      </section>

      {/* الخدمات */}
      <section className={card}>
        <h2 className="mb-4 text-lg font-bold">الخدمات</h2>
        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>العنوان الصغير</label>
            {text("servicesLabel")}
          </div>
          <div>
            <label className={label}>العنوان</label>
            {text("servicesTitle")}
          </div>
        </div>
        <div className="space-y-3">
          {c.services.map((s, i) => (
            <div key={i} className="grid gap-2 rounded-xl border border-line bg-white p-3 sm:grid-cols-[12rem_1fr_auto]">
              <input
                value={s.title}
                placeholder="اسم الخدمة"
                className={field}
                onChange={(e) =>
                  setC({ ...c, services: c.services.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)) })
                }
              />
              <input
                value={s.text}
                placeholder="وصف قصير"
                className={field}
                onChange={(e) =>
                  setC({ ...c, services: c.services.map((x, j) => (j === i ? { ...x, text: e.target.value } : x)) })
                }
              />
              <button
                type="button"
                onClick={() => setC({ ...c, services: c.services.filter((_, j) => j !== i) })}
                className="rounded-xl px-3 text-sm text-red-600 hover:bg-red-50"
              >
                حذف
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setC({ ...c, services: [...c.services, { title: "", text: "" }] })}
          className="mt-3 text-sm font-bold text-sand-dark"
        >
          + إضافة خدمة
        </button>
      </section>

      {/* الأرقام */}
      <section className={card}>
        <h2 className="mb-4 text-lg font-bold">الأرقام</h2>
        <div className="space-y-3">
          {c.stats.map((s, i) => (
            <div key={i} className="grid grid-cols-[8rem_1fr_auto] gap-2">
              <input
                value={s.value}
                placeholder="+500"
                dir="ltr"
                className={field}
                onChange={(e) =>
                  setC({ ...c, stats: c.stats.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)) })
                }
              />
              <input
                value={s.label}
                placeholder="عقار تم بيعه"
                className={field}
                onChange={(e) =>
                  setC({ ...c, stats: c.stats.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)) })
                }
              />
              <button
                type="button"
                onClick={() => setC({ ...c, stats: c.stats.filter((_, j) => j !== i) })}
                className="rounded-xl px-3 text-sm text-red-600 hover:bg-red-50"
              >
                حذف
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setC({ ...c, stats: [...c.stats, { value: "", label: "" }] })}
          className="mt-3 text-sm font-bold text-sand-dark"
        >
          + إضافة رقم
        </button>
      </section>

      {/* دعوة التواصل */}
      <section className={card}>
        <h2 className="mb-4 text-lg font-bold">قسم &quot;تواصل معنا&quot; أسفل الصفحة</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={label}>العنوان</label>
            {text("ctaTitle")}
          </div>
          <div>
            <label className={label}>النص</label>
            {text("ctaText")}
          </div>
          <div>
            <label className={label}>نص الزر</label>
            {text("ctaButton")}
          </div>
        </div>
      </section>

      {/* معلومات المكتب */}
      <section className={card}>
        <h2 className="mb-1 text-lg font-bold">معلومات المكتب</h2>
        <p className="mb-4 text-xs text-ink-soft">تظهر في أعلى وأسفل كل صفحات الموقع</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>اسم المكتب</label>
            {text("name")}
          </div>
          <div>
            <label className={label}>الاسم المختصر (أعلى الموقع)</label>
            {text("shortName")}
          </div>
          <div className="sm:col-span-2">
            <label className={label}>نبذة عن المكتب</label>
            {text("description", { textarea: true })}
          </div>
          <div>
            <label className={label}>رقم الجوال</label>
            {text("phone", { ltr: true, placeholder: "+9665xxxxxxxx" })}
          </div>
          <div>
            <label className={label}>رقم الواتساب (بالصيغة الدولية بدون +)</label>
            {text("whatsapp", { ltr: true, placeholder: "9665xxxxxxxx" })}
          </div>
          <div>
            <label className={label}>البريد الإلكتروني</label>
            {text("email", { ltr: true })}
          </div>
          <div>
            <label className={label}>المدينة</label>
            {text("city")}
          </div>
          <div>
            <label className={label}>العنوان</label>
            {text("address")}
          </div>
          <div>
            <label className={label}>رخصة فال</label>
            {text("license")}
          </div>
        </div>

        <h3 className="mb-3 mt-6 font-bold">حسابات التواصل (اتركها فاضية لو ما عندك)</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {(
            [
              ["x", "إكس (تويتر)"],
              ["instagram", "إنستقرام"],
              ["snapchat", "سناب شات"],
              ["tiktok", "تيك توك"],
            ] as const
          ).map(([k, name]) => (
            <div key={k}>
              <label className={label}>{name}</label>
              <input
                value={c.social[k]}
                onChange={(e) => setSocial(k, e.target.value)}
                dir="ltr"
                placeholder="https://..."
                className={field}
              />
            </div>
          ))}
        </div>
      </section>

      <div className="sticky bottom-4 flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-lg">
        <button
          disabled={pending}
          className="rounded-full bg-ink px-10 py-3 font-bold text-white hover:bg-ink-soft disabled:opacity-60"
        >
          {pending ? "جاري الحفظ..." : "حفظ التعديلات"}
        </button>
        {state?.ok && !pending && <p className="text-green-700">✓ تم الحفظ، والتعديلات ظاهرة في الموقع</p>}
        {state?.error && <p className="text-red-700">{state.error}</p>}
      </div>
    </form>
  );
}
