import { requireAdmin } from "@/lib/admin-auth";
import AccountForms from "./AccountForms";

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ reset?: string; email?: string }> }) {
  const supabase = await requireAdmin();
  const { reset, email } = await searchParams;
  const { data } = await supabase.auth.getUser();
  return (
    <>
      <h1 className="mb-2 text-xl font-bold">حسابي</h1>
      <p className="mb-6 text-sm text-ink-soft">
        اسم المستخدم الحالي:{" "}
        <b dir="ltr" className="text-ink">
          {data.user?.email}
        </b>
      </p>
      {reset && (
        <p className="mb-6 max-w-2xl rounded-xl bg-sand/20 p-4 font-bold">
          اكتب كلمة المرور الجديدة تحت واضغط حفظ
        </p>
      )}
      {email && <p className="mb-6 max-w-2xl rounded-xl bg-green-50 p-4 font-bold text-green-800">✓ تم تأكيد البريد الجديد، صار هو اسم المستخدم</p>}
      <AccountForms />
    </>
  );
}
