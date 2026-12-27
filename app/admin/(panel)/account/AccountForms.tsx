"use client";

import { useActionState } from "react";
import { changeEmail, changePassword } from "../../actions";

const field = "w-full rounded-xl border border-line bg-white px-4 py-3";
const label = "mb-1 block text-sm font-bold";
const card = "max-w-2xl space-y-4 rounded-2xl border border-line bg-white/60 p-6";

function Status({ state }: { state: { error?: string; ok?: string } | undefined }) {
  if (state?.ok) return <span className="font-bold text-green-700">{state.ok}</span>;
  if (state?.error) return <span className="font-bold text-red-700">{state.error}</span>;
  return null;
}

export default function AccountForms() {
  const [pState, pAction, pPending] = useActionState(changePassword, undefined);
  const [eState, eAction, ePending] = useActionState(changeEmail, undefined);

  return (
    <div className="space-y-6">
      <form action={pAction} className={card}>
        <h2 className="text-lg font-bold">🔑 تغيير كلمة المرور</h2>
        <div>
          <label className={label}>كلمة المرور الجديدة</label>
          <input type="password" name="password" required minLength={8} autoComplete="new-password" className={field} />
          <p className="mt-1 text-xs text-ink-soft">8 أحرف أو أكثر، وخلط بين أرقام وحروف</p>
        </div>
        <div>
          <label className={label}>أعد كتابتها</label>
          <input type="password" name="confirm" required minLength={8} autoComplete="new-password" className={field} />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button disabled={pPending} className="rounded-full bg-ink px-8 py-3 font-bold text-white disabled:opacity-60">
            {pPending ? "جاري الحفظ..." : "حفظ كلمة المرور"}
          </button>
          <Status state={pState} />
        </div>
      </form>

      <form action={eAction} className={card}>
        <h2 className="text-lg font-bold">✉️ تغيير اسم المستخدم (البريد الإلكتروني)</h2>
        <div>
          <label className={label}>البريد الجديد</label>
          <input type="email" name="email" required dir="ltr" autoComplete="email" className={field} />
          <p className="mt-1 text-xs text-ink-soft">بيوصلك رابط تأكيد على البريد الجديد، ولازم تفتحه عشان يتغيّر</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button disabled={ePending} className="rounded-full bg-ink px-8 py-3 font-bold text-white disabled:opacity-60">
            {ePending ? "جاري الإرسال..." : "تغيير البريد"}
          </button>
          <Status state={eState} />
        </div>
      </form>
    </div>
  );
}
