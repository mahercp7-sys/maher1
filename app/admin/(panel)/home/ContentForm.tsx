"use client";

import { useActionState, useState } from "react";
import { saveContent } from "../../actions";
import ImageUploader from "../ImageUploader";
import type { SiteContent, Slide } from "@/lib/content";

const field = "w-full rounded-xl border border-line bg-white px-4 py-3";
const label = "mb-1 block text-sm font-bold";
const card = "rounded-2xl border border-line bg-white/60 p-6";

const tabs = [
  { id: "brand", label: "🎨 الهوية والألوان" },
  { id: "header", label: "☰ الهيدر والقائمة" },
  { id: "home", label: "🖼️ الواجهة والصفحة الرئيسية" },
  { id: "pages", label: "📄 من نحن وتواصل معنا" },
  { id: "info", label: "📞 الجوال والبريد" },
] as const;

const palettes = [
  { name: "كحلي وذهبي", primary: "#0b1f33", accent: "#c8a96a", background: "#f7f5f0" },
  { name: "أخضر ملكي", primary: "#0f3d2e", accent: "#d4af37", background: "#f6f7f2" },
  { name: "أسود فاخر", primary: "#111111", accent: "#b89b5e", background: "#f5f5f4" },
  { name: "بني ورملي", primary: "#3b2a20", accent: "#d9a35b", background: "#faf6f0" },
  { name: "أزرق حديث", primary: "#0a2a66", accent: "#3fb6e8", background: "#f4f7fb" },
  { name: "عنابي", primary: "#4a1020", accent: "#e0b36a", background: "#faf5f3" },
];

// محرر قوائم عام (خدمات، أرقام، روابط...)
function ListEditor<T extends Record<string, string>>({
  items,
  onChange,
  fields,
  empty,
  addLabel,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  fields: { key: keyof T; placeholder: string; ltr?: boolean; width?: string }[];
  empty: T;
  addLabel: string;
}) {
  const cols = fields.map((f) => f.width ?? "1fr").join(" ") + " auto auto";
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="grid items-center gap-2" style={{ gridTemplateColumns: cols }}>
            {fields.map((f) => (
              <input
                key={String(f.key)}
                value={item[f.key]}
                placeholder={f.placeholder}
                dir={f.ltr ? "ltr" : undefined}
                className={field}
                onChange={(e) => onChange(items.map((x, j) => (j === i ? { ...x, [f.key]: e.target.value } : x)))}
              />
            ))}
            <div className="flex flex-col">
              <button type="button" onClick={() => move(i, -1)} className="px-2 text-xs text-ink-soft hover:text-ink" title="فوق">
                ▲
              </button>
              <button type="button" onClick={() => move(i, 1)} className="px-2 text-xs text-ink-soft hover:text-ink" title="تحت">
                ▼
              </button>
            </div>
            <button
              type="button"
              onClick={() => onChange(items.filter((_, j) => j !== i))}
              className="rounded-xl px-3 py-3 text-sm text-red-600 hover:bg-red-50"
            >
              حذف
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => onChange([...items, empty])} className="mt-3 text-sm font-bold text-sand-dark">
        + {addLabel}
      </button>
    </div>
  );
}

function Toggle({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-line bg-white px-4 py-3">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-5" />
      {children}
    </label>
  );
}

type TabId = (typeof tabs)[number]["id"];

export default function ContentForm({ initial, initialTab }: { initial: SiteContent; initialTab?: string }) {
  const [c, setC] = useState(initial);
  const [tab, setTab] = useState<TabId>(tabs.some((t) => t.id === initialTab) ? (initialTab as TabId) : "brand");
  const [state, action, pending] = useActionState(saveContent, undefined);

  const set = <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => setC((prev) => ({ ...prev, [key]: value }));

  const text = (key: keyof SiteContent, opts: { textarea?: boolean; ltr?: boolean; placeholder?: string; rows?: number } = {}) => {
    const props = {
      value: c[key] as string,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(key, e.target.value as never),
      className: field,
      dir: opts.ltr ? "ltr" : undefined,
      placeholder: opts.placeholder,
    };
    return opts.textarea ? <textarea rows={opts.rows ?? 3} {...props} /> : <input {...props} />;
  };

  const colorInput = (key: keyof SiteContent["colors"], name: string, hint: string) => (
    <div>
      <label className={label}>{name}</label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={c.colors[key]}
          onChange={(e) => set("colors", { ...c.colors, [key]: e.target.value })}
          className="h-12 w-16 cursor-pointer rounded-lg border border-line"
        />
        <input
          value={c.colors[key]}
          onChange={(e) => set("colors", { ...c.colors, [key]: e.target.value })}
          dir="ltr"
          className={field}
        />
      </div>
      <p className="mt-1 text-xs text-ink-soft">{hint}</p>
    </div>
  );

  const show = (id: string) => (tab === id ? "space-y-6" : "hidden");

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="data" value={JSON.stringify(c)} />

      {/* التبويبات */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-full px-5 py-2 text-sm font-bold ${tab === t.id ? "bg-ink text-white" : "bg-white hover:bg-sand/20"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ===== الهوية والألوان ===== */}
      <div className={show("brand")}>
        <section className={card}>
          <h2 className="mb-1 text-lg font-bold">الشعارات</h2>
          <p className="mb-5 text-xs text-ink-soft">كل الملفات تنحفظ في Cloudinary (مجلد brand). يفضّل SVG أو PNG بخلفية شفافة.</p>
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <label className={label}>شعار الهيدر (فاتح، يظهر على الغامق)</label>
              <ImageUploader initial={c.logo ? [c.logo] : []} name="logo" max={1} contain dark folder="brand" hint="" />
              <div className="mt-3">
                <Toggle checked={c.showNameWithLogo} onChange={(v) => set("showNameWithLogo", v)}>
                  اكتب الاسم المختصر جنب الشعار
                </Toggle>
              </div>
              <div className="mt-2">
                <Toggle checked={c.watermark} onChange={(v) => set("watermark", v)}>
                  شعار الشركة على صور العقارات
                </Toggle>
              </div>
            </div>
            <div>
              <label className={label}>شعار الفوتر (الشعار الكامل)</label>
              <ImageUploader initial={c.footerLogo ? [c.footerLogo] : []} name="footerLogo" max={1} contain dark folder="brand" hint="" />
            </div>
            <div>
              <label className={label}>أيقونة المتصفح</label>
              <ImageUploader initial={c.icon ? [c.icon] : []} name="icon" max={1} contain folder="brand" hint="تظهر في تبويب المتصفح وعلى شاشة الجوال" />
            </div>
          </div>
        </section>

        <section className={card}>
          <h2 className="mb-1 text-lg font-bold">العناصر الجرافيكية</h2>
          <p className="mb-5 text-xs text-ink-soft">من دليل الهوية: تعطي الموقع طابعكم الخاص</p>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className={label}>عنصر الواجهة (يطفو ببطء في الصفحة الرئيسية)</label>
              <ImageUploader initial={c.decorImage ? [c.decorImage] : []} name="decorImage" max={1} contain dark folder="brand" hint="" />
            </div>
            <div>
              <label className={label}>النقشة (خلفية قسم الأرقام)</label>
              <ImageUploader initial={c.patternImage ? [c.patternImage] : []} name="patternImage" max={1} contain dark folder="brand" hint="" />
            </div>
          </div>
        </section>

        <section className={card}>
          <h2 className="mb-1 text-lg font-bold">الخط</h2>
          <p className="mb-5 text-xs text-ink-soft">
            ارفع ملفات خط الهوية (TTF أو OTF أو WOFF2). لو ما رفعت شي، الموقع يستخدم خط IBM Plex Sans Arabic.
          </p>
          <div className="mb-4 max-w-sm">
            <label className={label}>اسم الخط (للتذكير)</label>
            {text("fontName", { placeholder: "Bahij TheSans" })}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className={label}>الوزن العادي (Regular أو Light)</label>
              <ImageUploader initial={c.fontRegular ? [c.fontRegular] : []} name="fontRegular" max={1} kind="font" folder="brand" hint="" />
            </div>
            <div>
              <label className={label}>الوزن العريض (Bold)</label>
              <ImageUploader initial={c.fontBold ? [c.fontBold] : []} name="fontBold" max={1} kind="font" folder="brand" hint="" />
            </div>
          </div>
        </section>

        <section className={card}>
          <h2 className="mb-4 text-lg font-bold">الألوان</h2>
          <p className="mb-2 text-sm text-ink-soft">اختيارات جاهزة:</p>
          <div className="mb-6 flex flex-wrap gap-2">
            {palettes.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => set("colors", { primary: p.primary, accent: p.accent, background: p.background })}
                className="flex items-center gap-2 rounded-full border border-line bg-white py-1 pe-4 ps-1 text-sm hover:border-ink"
              >
                <span className="flex">
                  <span className="size-6 rounded-full border-2 border-white" style={{ background: p.primary }} />
                  <span className="-ms-2 size-6 rounded-full border-2 border-white" style={{ background: p.accent }} />
                </span>
                {p.name}
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {colorInput("primary", "اللون الأساسي", "الهيدر، الفوتر، العناوين")}
            {colorInput("accent", "لون التمييز", "الأزرار، الأسعار، التفاصيل")}
            {colorInput("background", "لون الخلفية", "خلفية الصفحات")}
          </div>

          {/* معاينة مباشرة */}
          <p className="mb-2 mt-6 text-sm font-bold">معاينة:</p>
          <div className="overflow-hidden rounded-2xl border border-line" style={{ background: c.colors.background }}>
            <div className="flex items-center justify-between px-5 py-3 text-sm text-white" style={{ background: c.colors.primary }}>
              <span className="font-bold">{c.shortName}</span>
              <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: c.colors.accent, color: c.colors.primary }}>
                {c.headerButton.text}
              </span>
            </div>
            <div className="p-5">
              <p className="text-lg font-bold" style={{ color: c.colors.primary }}>
                {c.featuredTitle}
              </p>
              <div className="mt-3 w-48 rounded-xl border bg-white p-3" style={{ borderColor: `${c.colors.primary}22` }}>
                <p className="text-sm font-bold" style={{ color: c.colors.primary }}>
                  فيلا بحي النرجس
                </p>
                <p className="mt-1 font-bold" style={{ color: c.colors.accent }}>
                  2,850,000 ريال
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ===== الهيدر ===== */}
      <div className={show("header")}>
        <section className={card}>
          <h2 className="mb-1 text-lg font-bold">روابط القائمة</h2>
          <p className="mb-4 text-xs text-ink-soft">
            الصفحات المتاحة: <span dir="ltr">/</span> الرئيسية، <span dir="ltr">/properties</span> العقارات،{" "}
            <span dir="ltr">/about</span> من نحن، <span dir="ltr">/contact</span> تواصل معنا. وتقدر تحط أي رابط خارجي يبدأ بـ https://
          </p>
          <ListEditor
            items={c.nav}
            onChange={(v) => set("nav", v)}
            fields={[
              { key: "label", placeholder: "اسم الرابط" },
              { key: "href", placeholder: "/properties", ltr: true },
            ]}
            empty={{ label: "", href: "/" }}
            addLabel="إضافة رابط"
          />
        </section>

        <section className={card}>
          <h2 className="mb-4 text-lg font-bold">زر الهيدر (يفتح واتساب)</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Toggle checked={c.headerButton.show} onChange={(v) => set("headerButton", { ...c.headerButton, show: v })}>
              إظهار الزر
            </Toggle>
            <input
              value={c.headerButton.text}
              onChange={(e) => set("headerButton", { ...c.headerButton, text: e.target.value })}
              placeholder="نص الزر"
              className={field}
            />
          </div>
        </section>

        <section className={card}>
          <h2 className="mb-4 text-lg font-bold">اسم المكتب في الهيدر</h2>
          <label className={label}>الاسم المختصر (يظهر لو ما فيه لوقو)</label>
          {text("shortName")}
        </section>
      </div>

      {/* ===== الصفحة الرئيسية ===== */}
      <div className={show("home")}>
        <section className={card}>
          <h2 className="mb-4 text-lg font-bold">إظهار وإخفاء الأقسام</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {(
              [
                ["search", "مربع البحث"],
                ["featured", "العقارات المميزة"],
                ["services", "الخدمات"],
                ["stats", "الأرقام"],
                ["cta", "قسم التواصل أسفل الصفحة"],
              ] as const
            ).map(([k, name]) => (
              <Toggle key={k} checked={c.sections[k]} onChange={(v) => set("sections", { ...c.sections, [k]: v })}>
                {name}
              </Toggle>
            ))}
          </div>
        </section>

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
                hint="يفضّل صورة عرضية واضحة (مثل واجهة مبنى أو حي). اتركها فاضية للخلفية الملونة."
              />
            </div>
          </div>
        </section>

        <section className={card}>
          <h2 className="mb-1 text-lg font-bold">صور الواجهة المتحركة</h2>
          <p className="mb-4 text-xs text-ink-soft">
            الصور تتقلب في أعلى الصفحة الرئيسية مع حركة تكبير ناعمة. أول صورة تظهر أول ما تفتح الصفحة. لو ما فيه صور، تظهر صورة الخلفية العادية.
          </p>

          <div className="mb-5 max-w-xs">
            <label className={label}>مدة كل صورة</label>
            <select value={c.heroInterval} onChange={(e) => set("heroInterval", Number(e.target.value))} className={field}>
              {[4, 5, 6, 7, 8, 10, 12, 15].map((n) => (
                <option key={n} value={n}>
                  {n} ثواني
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            {c.heroSlides.map((sl, i) => {
              const upd = (p: Partial<Slide>) => set("heroSlides", c.heroSlides.map((x, j) => (j === i ? { ...x, ...p } : x)));
              const move = (d: number) => {
                const j = i + d;
                if (j < 0 || j >= c.heroSlides.length) return;
                const next = [...c.heroSlides];
                [next[i], next[j]] = [next[j], next[i]];
                set("heroSlides", next);
              };
              return (
                <div key={`${i}-${sl.image}`} className="grid gap-4 rounded-xl border border-line bg-white p-3 sm:grid-cols-[10rem_1fr_auto]">
                  <ImageUploader
                    initial={sl.image ? [sl.image] : []}
                    onChange={(imgs) => imgs[0] !== sl.image && imgs[0] && upd({ image: imgs[0] })}
                    name={`slide-${i}`}
                    max={1}
                    folder="brand"
                    hint=""
                  />
                  <div className="grid content-start gap-2">
                    <input value={sl.title} onChange={(e) => upd({ title: e.target.value })} placeholder="اسم المكان (يظهر على الصورة)" className={field} />
                    <input value={sl.credit} onChange={(e) => upd({ credit: e.target.value })} placeholder="حقوق الصورة (اسم المصور)" className={field} />
                    <input
                      value={sl.href ?? ""}
                      onChange={(e) => upd({ href: e.target.value })}
                      placeholder="رابط عند الضغط (اختياري) مثل /properties/..."
                      dir="ltr"
                      className={field}
                    />
                    <p className="text-xs text-ink-soft">صورة {i + 1}{i === 0 ? " · تظهر أول وحدة" : ""}</p>
                  </div>
                  <div className="flex items-start gap-1 sm:flex-col">
                    <button type="button" onClick={() => move(-1)} className="rounded-lg px-3 py-2 text-sm hover:bg-paper" title="قبل">▲</button>
                    <button type="button" onClick={() => move(1)} className="rounded-lg px-3 py-2 text-sm hover:bg-paper" title="بعد">▼</button>
                    <button
                      type="button"
                      onClick={() => set("heroSlides", c.heroSlides.filter((_, j) => j !== i))}
                      className="rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* إضافة صورة جديدة: ترفعها وتنضاف للقائمة مباشرة */}
          <div className="mt-4 rounded-xl border border-dashed border-line p-4">
            <p className="mb-2 text-sm font-bold">+ إضافة صور جديدة</p>
            <ImageUploader
              initial={[]}
              onUploaded={(image) => setC((prev) => ({ ...prev, heroSlides: [...prev.heroSlides, { image, title: "", credit: "" }] }))}
              name="newSlides"
              max={20}
              folder="brand"
              hint="اختر صورة أو أكثر (عرضية وواضحة). تقدر تكتب اسم المكان بعد الرفع."
            />
          </div>
        </section>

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
          <ListEditor
            items={c.services}
            onChange={(v) => set("services", v)}
            fields={[
              { key: "title", placeholder: "اسم الخدمة", width: "12rem" },
              { key: "text", placeholder: "وصف قصير" },
            ]}
            empty={{ title: "", text: "" }}
            addLabel="إضافة خدمة"
          />
        </section>

        <section className={card}>
          <h2 className="mb-4 text-lg font-bold">الأرقام</h2>
          <ListEditor
            items={c.stats}
            onChange={(v) => set("stats", v)}
            fields={[
              { key: "value", placeholder: "+500", ltr: true, width: "8rem" },
              { key: "label", placeholder: "عقار تم بيعه" },
            ]}
            empty={{ value: "", label: "" }}
            addLabel="إضافة رقم"
          />
        </section>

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
      </div>

      {/* ===== من نحن وتواصل معنا ===== */}
      <div className={show("pages")}>
        <section className={card}>
          <h2 className="mb-4 text-lg font-bold">صفحة من نحن</h2>
          <div className="grid gap-4">
            <div>
              <label className={label}>العنوان (فاضي = اسم المكتب)</label>
              {text("aboutTitle", { placeholder: c.name })}
            </div>
            <div>
              <label className={label}>النص (فاضي = نبذة المكتب)</label>
              {text("aboutText", { textarea: true, rows: 6, placeholder: c.description })}
            </div>
            <div>
              <label className={label}>القيم / المميزات</label>
              <ListEditor
                items={c.values}
                onChange={(v) => set("values", v)}
                fields={[
                  { key: "title", placeholder: "العنوان", width: "10rem" },
                  { key: "text", placeholder: "الوصف" },
                ]}
                empty={{ title: "", text: "" }}
                addLabel="إضافة"
              />
            </div>
          </div>
        </section>

        <section className={card}>
          <h2 className="mb-4 text-lg font-bold">صفحة تواصل معنا</h2>
          <div className="grid gap-4">
            <div>
              <label className={label}>العنوان</label>
              {text("contactTitle")}
            </div>
            <div>
              <label className={label}>النص</label>
              {text("contactText")}
            </div>
          </div>
        </section>
      </div>

      {/* ===== معلومات المكتب ===== */}
      <div className={show("info")}>
        <section className={card}>
          <h2 className="mb-1 text-lg font-bold">معلومات المكتب</h2>
          <p className="mb-4 text-xs text-ink-soft">تظهر في أعلى وأسفل كل صفحات الموقع</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={label}>اسم المكتب</label>
              {text("name")}
            </div>
            <div>
              <label className={label}>الاسم المختصر</label>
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
            <div className="sm:col-span-2">
              <label className={label}>🔎 كود التحقق من Google Search Console</label>
              {text("googleVerification", { ltr: true, placeholder: "مثال: AbCdEf123..." })}
              <p className="mt-1 text-xs text-ink-soft">من Search Console اختر طريقة التحقق (HTML tag) وانسخ قيمة content فقط</p>
            </div>
          </div>
        </section>

        <section className={card}>
          <h2 className="mb-4 text-lg font-bold">حسابات التواصل (اتركها فاضية لو ما عندك)</h2>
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
                  onChange={(e) => set("social", { ...c.social, [k]: e.target.value })}
                  dir="ltr"
                  placeholder="https://..."
                  className={field}
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="sticky bottom-4 z-10 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-lg">
        <button disabled={pending} className="rounded-full bg-ink px-10 py-3 font-bold text-white hover:bg-ink-soft disabled:opacity-60">
          {pending ? "جاري الحفظ..." : "حفظ كل التعديلات"}
        </button>
        {state?.ok && !pending && <p className="text-green-700">✓ تم الحفظ، والتعديلات ظاهرة في الموقع</p>}
        {state?.error && <p className="text-red-700">{state.error}</p>}
      </div>
    </form>
  );
}
