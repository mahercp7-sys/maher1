"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="mt-6 space-y-4">
      <input
        type="password"
        name="password"
        required
        autoFocus
        autoComplete="current-password"
        className="w-full rounded-xl border border-line bg-paper px-4 py-3"
        placeholder="كلمة المرور"
      />
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      <button
        disabled={pending}
        className="w-full rounded-xl bg-ink py-3 font-bold text-white disabled:opacity-60"
      >
        {pending ? "جاري الدخول..." : "دخول"}
      </button>
    </form>
  );
}
