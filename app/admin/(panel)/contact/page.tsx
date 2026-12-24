import { requireAdmin } from "@/lib/admin-auth";
import { mergeContent } from "@/lib/content";
import ContactForm from "./ContactForm";

export default async function ContactPage() {
  const supabase = await requireAdmin();
  const { data } = await supabase.from("site_content").select("data").eq("id", 1).maybeSingle();
  const c = mergeContent(data?.data);
  return (
    <>
      <h1 className="mb-2 text-xl font-bold">بيانات التواصل</h1>
      <p className="mb-6 text-sm text-ink-soft">عدّل الرقم أو البريد واضغط حفظ</p>
      <ContactForm initial={{ phone: c.phone, whatsapp: c.whatsapp, email: c.email, license: c.license, address: c.address }} />
    </>
  );
}
