"use client";

import { useActionState } from "react";
import { forgotPassword } from "../actions";

export default function ForgotForm() {
  const [state, action, pending] = useActionState(forgotPassword, undefined);
  if (state?.ok) return <p className="mt-6 rounded-xl bg-green-50 p-4 text-sm leading-7 text-green-800">{state.ok}</p>;
  return (
    <form action={action} className="mt-6 space-y-4">
      <input
        type="email"
        name="email"
        required
        autoFocus
        autoComplete="email"
        dir="ltr"
        className="w-full rounded-xl border border-line bg-paper px-4 py-3"
        placeholder="البريد الإلكتروني"
      />
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      <button disabled={pending} className="w-full rounded-xl bg-ink py-3 font-bold text-white disabled:opacity-60">
        {pending ? "جاري الإرسال..." : "أرسل لي الرابط"}
      </button>
    </form>
  );
}
