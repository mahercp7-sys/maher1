import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// عميل Supabase باسم المستخدم المسجّل (صلاحياته تحددها قواعد RLS في قاعدة البيانات)
export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // الصفحات ما تقدر تكتب كوكيز: الـ proxy يتكفل بتجديد الجلسة
        }
      },
    },
  });
}
