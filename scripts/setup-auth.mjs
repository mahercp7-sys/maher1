// إعداد Supabase Auth: قفل التسجيل العام + إنشاء حساب مدير
// الاستخدام: node scripts/setup-auth.mjs email@example.com
import { readFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split(/\r?\n/)
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]),
);
const url = env.NEXT_PUBLIC_SUPABASE_URL;
const ref = new URL(url).hostname.split(".")[0];
const email = process.argv[2];

// 1) قفل التسجيل العام: الحسابات تنضاف من لوحة Supabase بس
let r = await fetch(`https://api.supabase.com/v1/projects/${ref}/config/auth`, {
  method: "PATCH",
  headers: { Authorization: `Bearer ${env.SUPABASE_ACCESS_TOKEN}`, "Content-Type": "application/json" },
  body: JSON.stringify({ disable_signup: true, external_email_enabled: true }),
});
console.log("قفل التسجيل العام:", r.status, r.ok ? "✓" : await r.text());

// 2) إنشاء حساب المدير بكلمة مرور اللوحة الحالية
if (email) {
  r = await fetch(`${url}/auth/v1/admin/users`, {
    method: "POST",
    headers: { apikey: env.SUPABASE_SECRET_KEY, Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password: env.ADMIN_PASSWORD, email_confirm: true }),
  });
  const j = await r.json();
  console.log("إنشاء الحساب:", r.status, r.ok ? `✓ ${j.email}` : JSON.stringify(j));

  // 3) تجربة الدخول
  r = await fetch(`${url}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: env.NEXT_PUBLIC_SUPABASE_ANON_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password: env.ADMIN_PASSWORD }),
  });
  console.log("تجربة الدخول:", r.status, r.ok ? "✓" : await r.text());
}
