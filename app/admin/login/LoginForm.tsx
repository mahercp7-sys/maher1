"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login } from "../actions";

export default function LoginForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState(login, undefined);
  const error = state?.error ?? notice;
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
        placeholder="اسم المستخدم (البريد الإلكتروني)"
      />
      <input
        type="password"
        name="password"
        required
        autoComplete="current-password"
        className="w-full rounded-xl border border-line bg-paper px-4 py-3"
        placeholder="كلمة المرور"
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button disabled={pending} className="w-full rounded-xl bg-ink py-3 font-bold text-white disabled:opacity-60">
        {pending ? "جاري الدخول..." : "دخول"}
      </button>
      <Link href="/admin/forgot" className="block text-center text-sm font-bold text-sand-dark hover:underline">
        نسيت كلمة المرور أو اسم المستخدم؟
      </Link>
    </form>
  );
}
