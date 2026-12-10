import { adminFetch } from "@/lib/supabase-admin";
import { defaultContent, type SiteContent } from "@/lib/content";
import ContentForm from "./ContentForm";

export default async function EditHome() {
  // نقرأ مباشرة بدون كاش عشان تشوف آخر نسخة محفوظة
  const rows: { data: Partial<SiteContent> }[] = await adminFetch("site_content?id=eq.1&select=data");
  const data = rows[0]?.data ?? {};
  const content: SiteContent = {
    ...defaultContent,
    ...data,
    social: { ...defaultContent.social, ...data.social },
  };

  return (
    <>
      <h1 className="mb-6 text-xl font-bold">تعديل الصفحة الرئيسية ومعلومات المكتب</h1>
      <ContentForm initial={content} />
    </>
  );
}
