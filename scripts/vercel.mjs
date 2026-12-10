// أدوات Vercel (يستخدمها Claude): عرض المشاريع، حذف الزايد، إعادة النشر
// node scripts/vercel.mjs list | delete <name...> | redeploy <name> | status <name>
import { readFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split(/\r?\n/)
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]),
);
const token = env.VERCEL_TOKEN;
if (!token) {
  console.error("VERCEL_TOKEN غير موجود في .env.local");
  process.exit(1);
}
const api = async (path, init = {}) => {
  const r = await fetch(`https://api.vercel.com${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...init.headers },
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`${r.status} ${text}`);
  return text ? JSON.parse(text) : null;
};

const [cmd, ...args] = process.argv.slice(2);

if (cmd === "list") {
  const { projects } = await api("/v10/projects?limit=100");
  for (const p of projects) {
    console.log(`${p.name}\t${p.link?.type ?? "-"}:${p.link?.org ?? ""}/${p.link?.repo ?? ""}\t${p.framework ?? "-"}`);
  }
} else if (cmd === "delete") {
  for (const name of args) {
    await api(`/v9/projects/${encodeURIComponent(name)}`, { method: "DELETE" });
    console.log("حُذف:", name);
  }
} else if (cmd === "status") {
  const { deployments } = await api(`/v6/deployments?app=${encodeURIComponent(args[0])}&limit=3`);
  for (const d of deployments) console.log(d.state, d.meta?.githubCommitMessage ?? "", new Date(d.created).toISOString());
} else if (cmd === "redeploy") {
  const name = args[0];
  const project = await api(`/v9/projects/${encodeURIComponent(name)}`);
  const d = await api("/v13/deployments", {
    method: "POST",
    body: JSON.stringify({
      name,
      project: project.id,
      target: "production",
      gitSource: { type: "github", repoId: project.link.repoId, ref: "main" },
    }),
  });
  console.log("بدأ النشر:", d.id, d.readyState ?? d.status, `https://${d.url}`);
} else {
  console.log("الأوامر: list | delete <name...> | status <name> | redeploy <name>");
}
