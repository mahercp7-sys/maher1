import { adminFetch } from "@/lib/supabase-admin";
import { defaultContent, type SiteContent } from "@/lib/content";
import ContentForm from "./ContentForm";

export default async function EditHome() {
  // نقرأ مباشرة بدون كاش عشان تشوف آخر نسخة محفوظة
  let rows: { data: Partial<SiteContent> }[];
  try {
    rows = await adminFetch("site_content?id=eq.1&select=data");
  } catch (e) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800">
        <p className="font-bold">جدول المحتوى غير موجود في قاعدة البيانات</p>
        <p className="mt-2 text-sm">
          شغّل ملف <code>supabase/004_site_content.sql</code> في Supabase ← SQL Editor، وبعدها حدّث الصفحة.
        </p>
        <p className="mt-3 text-xs opacity-70" dir="ltr">
          {String(e).slice(0, 200)}
        </p>
      </div>
    );
  }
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
