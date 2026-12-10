import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { logout } from "../actions";

export const metadata: Metadata = { title: "لوحة التحكم", robots: { index: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="container-x py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <Link href="/admin" className="text-2xl font-bold">
          لوحة التحكم
        </Link>
        <div className="flex items-center gap-3 text-sm">
          <Link href="/" target="_blank" className="text-ink-soft hover:text-sand-dark">
            عرض الموقع ↗
          </Link>
          <form action={logout}>
            <button className="rounded-full border border-line px-4 py-2 hover:bg-white">خروج</button>
          </form>
        </div>
      </div>
      {children}
    </div>
  );
}
