"use client";

import { useActionState } from "react";
import { saveContact } from "../../actions";

const field = "w-full rounded-xl border border-line bg-white px-4 py-3 text-lg";
const label = "mb-1 block text-sm font-bold";

type Contact = { phone: string; whatsapp: string; email: string; license: string; address: string };

export default function ContactForm({ initial }: { initial: Contact }) {
  const [state, action, pending] = useActionState(saveContact, undefined);

  const input = (name: keyof Contact, title: string, hint: string, opts: { ltr?: boolean; type?: string; placeholder?: string } = {}) => (
    <div>
      <label className={label} htmlFor={name}>
        {title}
      </label>
      <input
        id={name}
        name={name}
        type={opts.type ?? "text"}
        defaultValue={initial[name]}
        dir={opts.ltr ? "ltr" : undefined}
        placeholder={opts.placeholder}
        className={field}
      />
      <p className="mt-1 text-xs text-ink-soft">{hint}</p>
    </div>
  );

  return (
    <form action={action} className="max-w-2xl space-y-5 rounded-2xl border border-line bg-white/60 p-6">
      {input("phone", "📞 رقم الجوال", "يظهر للزوار في الموقع وزر الاتصال", { ltr: true, type: "tel", placeholder: "+966 5x xxx xxxx" })}
      {input("whatsapp", "💬 رقم الواتساب", "بالصيغة الدولية بدون + وبدون صفر: 9665xxxxxxxx", { ltr: true, type: "tel", placeholder: "9665xxxxxxxx" })}
      {input("email", "✉️ البريد الإلكتروني", "يظهر للزوار في صفحة تواصل معنا وأسفل الموقع", { ltr: true, type: "email", placeholder: "info@soqof.sa" })}
      {input("license", "🪪 رخصة فال", "رقم رخصة الوساطة العقارية")}
      {input("address", "📍 العنوان", "مثال: جدة - حي الروضة")}

      <div className="flex items-center gap-4 pt-2">
        <button disabled={pending} className="rounded-full bg-ink px-8 py-3 font-bold text-white disabled:opacity-60">
          {pending ? "جاري الحفظ..." : "حفظ"}
        </button>
        {state?.ok && <span className="font-bold text-green-700">✓ تم الحفظ، يظهر في الموقع خلال ثوانٍ</span>}
        {state?.error && <span className="font-bold text-red-700">{state.error}</span>}
      </div>
    </form>
  );
}
