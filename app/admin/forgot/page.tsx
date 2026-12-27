import type { Metadata } from "next";
import Link from "next/link";
import ForgotForm from "./ForgotForm";

export const metadata: Metadata = { title: "نسيت كلمة المرور", robots: { index: false } };

export default function ForgotPage() {
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-16">
      <div className="w-full max-w-sm rounded-3xl border border-line bg-white p-8">
        <h1 className="text-2xl font-bold">نسيت كلمة المرور؟</h1>
        <p className="mt-1 text-sm text-ink-soft">
          اكتب بريدك الإلكتروني، ونرسل لك إيميل فيه اسم المستخدم ورابط تعيّن منه كلمة مرور جديدة.
        </p>
        <ForgotForm />
        <Link href="/admin/login" className="mt-4 block text-center text-sm text-ink-soft hover:text-sand-dark">
          ← رجوع لتسجيل الدخول
        </Link>
      </div>
    </div>
  );
}
