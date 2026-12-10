"use server";

import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, checkPassword, requireAdmin, sessionToken } from "@/lib/admin-auth";
import { adminFetch } from "@/lib/supabase-admin";
import { isHex, type SiteContent } from "@/lib/content";

// ===== الدخول والخروج =====

export async function login(_: unknown, formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 800)); // يبطئ محاولات التخمين
    return { error: "كلمة المرور غير صحيحة" };
  }
  (await cookies()).set(ADMIN_COOKIE, sessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

// ===== رفع الصور: توقيع يسمح للمتصفح يرفع لـ Cloudinary مباشرة =====

export async function signUpload() {
  await requireAdmin();
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) throw new Error("مفاتيح Cloudinary ناقصة");

  const folder = "properties";
  const timestamp = Math.round(Date.now() / 1000);
  const signature = createHash("sha1")
    .update(`folder=${folder}&timestamp=${timestamp}${apiSecret}`)
    .digest("hex");
  return { cloudName, apiKey, folder, timestamp, signature };
}

// ===== حفظ وحذف العقار =====

const num = (v: FormDataEntryValue | null) => {
  const s = String(v ?? "").replace(/[,\s]/g, "");
  return s === "" ? null : Number(s);
};

export type SaveState = { error?: string } | undefined;

export async function saveProperty(_: SaveState, formData: FormData): Promise<SaveState> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const images: string[] = JSON.parse(String(formData.get("images") || "[]"));
  const title = String(formData.get("title") ?? "").trim();
  const price = num(formData.get("price"));
  const area = num(formData.get("area"));

  if (!title) return { error: "اكتب عنوان العقار" };
  if (price === null || isNaN(price)) return { error: "اكتب السعر بالأرقام" };
  if (area === null || isNaN(area) || area <= 0) return { error: "اكتب المساحة بالأرقام" };

  const slugInput = String(formData.get("slug") ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const row = {
    title,
    type: String(formData.get("type")),
    purpose: String(formData.get("purpose")),
    city: String(formData.get("city") ?? "").trim() || "الرياض",
    district: String(formData.get("district") ?? "").trim(),
    price,
    area,
    bedrooms: num(formData.get("bedrooms")),
    bathrooms: num(formData.get("bathrooms")),
    description: String(formData.get("description") ?? "").trim(),
    features: String(formData.get("features") ?? "")
      .split(/[\n،,]/)
      .map((s) => s.trim())
      .filter(Boolean),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
    image: images[0] ?? null,
    images,
  };

  if (!row.district) return { error: "اكتب الحي" };

  try {
    if (id) {
      await adminFetch(`properties?id=eq.${Number(id)}`, {
        method: "PATCH",
        body: JSON.stringify(slugInput ? { ...row, slug: slugInput } : row),
      });
    } else {
      const slug = slugInput || `p-${Date.now().toString(36)}`;
      await adminFetch("properties", { method: "POST", body: JSON.stringify({ ...row, slug }) });
    }
  } catch (e) {
    const msg = String(e);
    if (msg.includes("23505")) return { error: "الرابط (slug) مستخدم لعقار ثاني، اختر غيره" };
    return { error: `ما انحفظ: ${msg}` };
  }

  revalidatePath("/", "layout"); // يحدث الموقع فوراً
  redirect("/admin");
}

// ===== محتوى الصفحة الرئيسية ومعلومات المكتب =====

export type ContentState = { error?: string; ok?: boolean } | undefined;

export async function saveContent(_: ContentState, formData: FormData): Promise<ContentState> {
  await requireAdmin();
  let data: SiteContent;
  try {
    data = JSON.parse(String(formData.get("data")));
  } catch {
    return { error: "البيانات غير صالحة" };
  }
  const hero: string[] = JSON.parse(String(formData.get("heroImage") || "[]"));
  const logo: string[] = JSON.parse(String(formData.get("logo") || "[]"));
  data.heroImage = hero[0] ?? null;
  data.logo = logo[0] ?? null;
  data.services = data.services.filter((s) => s.title.trim());
  data.values = data.values.filter((s) => s.title.trim());
  data.stats = data.stats.filter((s) => s.value.trim() && s.label.trim());
  data.nav = data.nav.filter((n) => n.label.trim() && n.href.trim());

  if (!data.name.trim()) return { error: "اكتب اسم المكتب" };
  for (const [k, v] of Object.entries(data.colors)) {
    if (!isHex(v)) return { error: `اللون (${k}) غير صالح` };
  }
  if (!data.whatsapp.replace(/\D/g, "")) return { error: "اكتب رقم الواتساب" };

  try {
    await adminFetch("site_content", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify({ id: 1, data, updated_at: new Date().toISOString() }),
    });
  } catch (e) {
    return { error: `ما انحفظ: ${String(e)}` };
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function deleteProperty(formData: FormData) {
  await requireAdmin();
  await adminFetch(`properties?id=eq.${Number(formData.get("id"))}`, { method: "DELETE" });
  revalidatePath("/", "layout");
  redirect("/admin");
}
