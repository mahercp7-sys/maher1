import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "دخول لوحة التحكم", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-16">
      <div className="w-full max-w-sm rounded-3xl border border-line bg-white p-8">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
        <p className="mt-1 text-sm text-ink-soft">سجّل دخولك بحسابك</p>
        <LoginForm notice={e === "not-admin" ? "هذا الحساب ما عنده صلاحية دخول لوحة التحكم" : e === "link" ? "الرابط انتهى أو استُخدم قبل، اطلب رابط جديد من (نسيت كلمة المرور)" : undefined} />
      </div>
    </div>
  );
}
