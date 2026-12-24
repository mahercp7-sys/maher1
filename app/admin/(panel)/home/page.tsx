import { requireAdmin } from "@/lib/admin-auth";
import { mergeContent, type SiteContent } from "@/lib/content";
import ContentForm from "./ContentForm";

export default async function EditHome({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const { tab } = await searchParams;
  const supabase = await requireAdmin();
  // نقرأ مباشرة بدون كاش عشان تشوف آخر نسخة محفوظة
  const { data, error } = await supabase.from("site_content").select("data").eq("id", 1).maybeSingle();
  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800">
        <p className="font-bold">ما قدرت أقرأ محتوى الموقع</p>
        <p className="mt-3 text-xs opacity-70" dir="ltr">
          {error.message}
        </p>
      </div>
    );
  }
  const content: SiteContent = mergeContent(data?.data);

  return (
    <>
      <h1 className="mb-6 text-xl font-bold">تصميم ومحتوى الموقع</h1>
      <ContentForm key={tab ?? "brand"} initial={content} initialTab={tab} />
    </>
  );
}
