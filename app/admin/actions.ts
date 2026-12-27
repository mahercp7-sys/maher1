"use server";

import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { createClient } from "@/lib/supabase/server";
import { ASSET_FIELDS, isHex, type SiteContent } from "@/lib/content";

// ===== الدخول والخروج (Supabase Auth) =====

export async function login(_: unknown, formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "البريد أو كلمة المرور غير صحيحة" };

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    return { error: "هذا الحساب ما عنده صلاحية دخول لوحة التحكم" };
  }
  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ===== رفع الملفات: توقيع يسمح للمتصفح يرفع لـ Cloudinary مباشرة =====

const FOLDERS = ["properties", "brand"] as const;

export async function signUpload(folder: (typeof FOLDERS)[number] = "properties") {
  await requireAdmin();
  if (!FOLDERS.includes(folder)) throw new Error("مجلد غير مسموح");
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) throw new Error("مفاتيح Cloudinary ناقصة");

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
  const supabase = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const images: string[] = JSON.parse(String(formData.get("images") || "[]"));
  const title = String(formData.get("title") ?? "").trim();
  const price = num(formData.get("price"));
  const area = num(formData.get("area"));

  if (!title) return { error: "اكتب عنوان العقار" };
  let units: { label: string; status: string }[] = [];
  try {
    units = (JSON.parse(String(formData.get("units") || "[]")) as { label: string; status: string }[])
      .filter((u) => ["متاح", "محجوز", "مباع"].includes(u.status))
      .map((u, i) => ({ label: String(u.label ?? "").trim().slice(0, 40) || `وحدة ${i + 1}`, status: u.status }))
      .slice(0, 50);
  } catch {}
  const locationInput = String(formData.get("location") ?? "").trim();
  if (locationInput && !/^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+)/i.test(locationInput))
    return { error: "رابط الموقع لازم يكون من خرائط Google" };
  if (price === null || isNaN(price)) return { error: "اكتب السعر بالأرقام" };
  if (area !== null && (isNaN(area) || area <= 0)) return { error: "المساحة لازم تكون رقم (أو اتركها فاضية)" };

  const slugInput = String(formData.get("slug") ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const row = {
    title,
    type: String(formData.get("type")),
    purpose: String(formData.get("purpose")),
    city: String(formData.get("city") ?? "").trim() || "جدة",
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
    units,
    location: locationInput,
  };


  const { error } = id
    ? await supabase
        .from("properties")
        .update(slugInput ? { ...row, slug: slugInput } : row)
        .eq("id", Number(id))
    : await supabase.from("properties").insert({ ...row, slug: slugInput || `p-${Date.now().toString(36)}` });

  if (error) {
    if (error.code === "23505") return { error: "الرابط (slug) مستخدم لعقار ثاني، اختر غيره" };
    return { error: `ما انحفظ: ${error.message}` };
  }

  revalidatePath("/", "layout"); // يحدث الموقع فوراً
  redirect("/admin");
}

export async function deleteProperty(formData: FormData) {
  const supabase = await requireAdmin();
  await supabase.from("properties").delete().eq("id", Number(formData.get("id")));
  revalidatePath("/", "layout");
  redirect("/admin");
}

// ===== تصميم ومحتوى الموقع =====

export type ContentState = { error?: string; ok?: boolean } | undefined;

export async function saveContent(_: ContentState, formData: FormData): Promise<ContentState> {
  const supabase = await requireAdmin();
  let data: SiteContent;
  try {
    data = JSON.parse(String(formData.get("data")));
  } catch {
    return { error: "البيانات غير صالحة" };
  }

  // الصور والملفات (شعار، خلفيات، خطوط) تجي من أداة الرفع
  for (const key of ASSET_FIELDS) {
    const files: string[] = JSON.parse(String(formData.get(key) || "[]"));
    data[key] = files[0] ?? null;
  }

  data.services = data.services.filter((s) => s.title.trim());
  data.values = data.values.filter((s) => s.title.trim());
  data.stats = data.stats.filter((s) => s.value.trim() && s.label.trim());
  data.nav = data.nav.filter((n) => n.label.trim() && n.href.trim());

  if (!data.name.trim()) return { error: "اكتب اسم المكتب" };
  for (const [k, v] of Object.entries(data.colors)) {
    if (!isHex(v)) return { error: `اللون (${k}) غير صالح` };
  }
  if (!data.whatsapp.replace(/\D/g, "")) return { error: "اكتب رقم الواتساب" };
  data.heroSlides = (data.heroSlides ?? []).filter((s) => s.image?.startsWith("https://res.cloudinary.com/"));
  // الرابط: صفحة داخل الموقع (/...) أو رابط https فقط
  data.heroSlides = data.heroSlides.map((s) => {
    const href = (s.href ?? "").trim();
    return { ...s, href: /^\/(?!\/)/.test(href) || href.startsWith("https://") ? href : "" };
  });
  data.heroInterval = Math.min(20, Math.max(3, Number(data.heroInterval) || 6));
  // يقبل الكود نفسه أو الوسم كامل <meta ... content="...">
  const gv = String(data.googleVerification ?? "").trim();
  data.googleVerification = (gv.match(/content="([^"]+)"/)?.[1] ?? gv).replace(/[^w-]/g, "");

  const { error } = await supabase
    .from("site_content")
    .upsert({ id: 1, data, updated_at: new Date().toISOString() });
  if (error) return { error: `ما انحفظ: ${error.message}` };

  revalidatePath("/", "layout");
  return { ok: true };
}

// حفظ بيانات التواصل فقط (الجوال، الواتساب، البريد...) بدون لمس باقي المحتوى
export async function saveContact(_: ContentState, formData: FormData): Promise<ContentState> {
  const supabase = await requireAdmin();
  const { data: row, error: readError } = await supabase.from("site_content").select("data").eq("id", 1).maybeSingle();
  if (readError) return { error: `ما قدرت أقرأ المحتوى: ${readError.message}` };

  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const phone = get("phone");
  const whatsapp = get("whatsapp").replace(/\D/g, "").replace(/^00/, "");
  const email = get("email");

  if (!phone) return { error: "اكتب رقم الجوال" };
  if (!/^9665\d{8}$/.test(whatsapp)) return { error: "رقم الواتساب لازم يكون بالشكل 9665xxxxxxxx" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "البريد الإلكتروني غير صحيح" };

  const data = { ...(row?.data ?? {}), phone, whatsapp, email, license: get("license"), address: get("address") };
  const { error } = await supabase
    .from("site_content")
    .upsert({ id: 1, data, updated_at: new Date().toISOString() });
  if (error) return { error: `ما انحفظ: ${error.message}` };

  revalidatePath("/", "layout");
  return { ok: true };
}

// ===== الحساب: نسيت كلمة المرور، تغيير كلمة المرور والبريد =====

export type AccountState = { error?: string; ok?: string } | undefined;

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://suquf.vercel.app";

export async function forgotPassword(_: AccountState, formData: FormData): Promise<AccountState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "اكتب بريد إلكتروني صحيح" };
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${SITE}/admin/account` });
  if (error && /rate|limit|seconds/i.test(error.message)) return { error: "طلبت أكثر من مرة، انتظر شوي وحاول مرة ثانية" };
  // ما نقول إذا البريد موجود أو لا (حماية)
  return { ok: "إذا البريد مسجّل عندنا، بيوصلك خلال دقائق إيميل فيه اسم المستخدم ورابط لتعيين كلمة مرور جديدة. شيّك على البريد الوارد والسبام." };
}

export async function changePassword(_: AccountState, formData: FormData): Promise<AccountState> {
  const supabase = await requireAdmin();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (password.length < 8) return { error: "كلمة المرور لازم تكون 8 أحرف أو أكثر" };
  if (password !== confirm) return { error: "كلمتا المرور غير متطابقتين" };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: /same|different/i.test(error.message) ? "هذي نفس كلمة المرور الحالية، اختر وحدة جديدة" : `ما تغيّرت: ${error.message}` };
  return { ok: "✓ تم تغيير كلمة المرور" };
}

export async function changeEmail(_: AccountState, formData: FormData): Promise<AccountState> {
  const supabase = await requireAdmin();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "اكتب بريد إلكتروني صحيح" };
  const { error } = await supabase.auth.updateUser({ email }, { emailRedirectTo: `${SITE}/admin/account` });
  if (error) return { error: /already|registered|exists/i.test(error.message) ? "هذا البريد مستخدم في حساب ثاني" : `ما تغيّر: ${error.message}` };
  return { ok: `أرسلنا رابط تأكيد إلى ${email}. افتحه عشان يصير هو اسم المستخدم الجديد. لين ما تأكده تقدر تدخل بالبريد القديم.` };
}
