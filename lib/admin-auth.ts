import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const ADMIN_COOKIE = "admin_session";

// التوكن مشتق من كلمة المرور: إذا غيرتها في Vercel تنطرد كل الجلسات القديمة
function expectedToken() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) throw new Error("ADMIN_PASSWORD غير موجود في متغيرات البيئة");
  return createHmac("sha256", password).update("maher1-admin-session").digest("hex");
}

export function checkPassword(input: string) {
  const password = process.env.ADMIN_PASSWORD ?? "";
  const a = Buffer.from(input);
  const b = Buffer.from(password);
  return password.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}

export function sessionToken() {
  return expectedToken();
}

export async function isAdmin() {
  const value = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!value) return false;
  const a = Buffer.from(value);
  const b = Buffer.from(expectedToken());
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
