// تشغيل SQL على Supabase مباشرة (يستخدمه Claude بدل ما تشغله يدوياً)
// الاستخدام:  node scripts/run-sql.mjs supabase/005_xxx.sql
//        أو:  node scripts/run-sql.mjs -e "select 1"
import { readFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split(/\r?\n/)
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]),
);

const token = env.SUPABASE_ACCESS_TOKEN;
const ref = new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname.split(".")[0];
if (!token) {
  console.error("SUPABASE_ACCESS_TOKEN غير موجود في .env.local");
  process.exit(1);
}

const [flag, arg] = process.argv.slice(2);
const query = flag === "-e" ? arg : readFileSync(flag, "utf8");

const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  body: JSON.stringify({ query }),
});
const text = await res.text();
if (!res.ok) {
  console.error(`فشل (${res.status}): ${text}`);
  process.exit(1);
}
console.log(text);
