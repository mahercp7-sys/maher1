import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// يتأكد إن الزائر مسجّل دخول ومن المدراء (جدول admins في Supabase)
// ويرجع عميل Supabase باسمه عشان كل العمليات تمشي على صلاحياته
export async function requireAdmin() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/admin/login");

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    redirect("/admin/login?e=not-admin");
  }
  return supabase;
}
