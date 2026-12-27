import Image from "next/image";
import { unitSummary, type Unit } from "@/lib/units";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { formatPrice } from "@/lib/properties";

type Row = {
  id: number;
  title: string;
  type: string;
  purpose: string;
  district: string;
  price: number;
  image: string | null;
  featured: boolean;
  published: boolean;
  units: Unit[] | null;
};

export default async function AdminHome() {
  const supabase = await requireAdmin();
  const { data, error } = await supabase
    .from("properties")
    .select("id,title,type,purpose,district,price,image,featured,published,units")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  const rows = data as Row[];

  return (
    <>
      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <Link href="/admin/contact" className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 hover:border-sand">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-sand/20 text-2xl">📞</span>
          <span>
            <span className="block text-lg font-bold">الجوال والبريد الإلكتروني</span>
            <span className="text-sm text-ink-soft">عدّل رقم الجوال والواتساب والبريد</span>
          </span>
        </Link>
        <Link href="/admin/home?tab=home" className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 hover:border-sand">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-sand/20 text-2xl">🖼️</span>
          <span>
            <span className="block text-lg font-bold">الواجهة</span>
            <span className="text-sm text-ink-soft">الصور المتحركة والعناوين في الصفحة الرئيسية</span>
          </span>
        </Link>
      </div>

      <div className="flex items-center justify-between gap-4">
        <p className="text-ink-soft">{rows.length} عقار</p>
        <Link href="/admin/new" className="rounded-full bg-sand px-6 py-3 font-bold text-on-sand hover:bg-sand-dark">
          + إضافة عقار
        </Link>
      </div>

      <ul className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {rows.map((r) => (
          <li key={r.id}>
            <Link href={`/admin/${r.id}`} className="flex items-center gap-4 p-4 hover:bg-paper">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-ink">
                {r.image && <Image src={r.image} alt="" fill sizes="64px" className="object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{r.title}</p>
                <p className="text-sm text-ink-soft">
                  {[r.type, r.purpose, r.district, r.price ? `${formatPrice(r.price)} ريال` : "السعر عند التواصل"].filter(Boolean).join(" · ")}
                </p>
              </div>
              <div className="flex shrink-0 gap-2 text-xs">
                {(() => {
                  const u = unitSummary(r.units);
                  return u.total ? (
                    <span className="rounded-full bg-paper px-2 py-1">
                      <b className="text-emerald-700">{u.available} متاح</b> · <b className="text-amber-600">{u.reserved} محجوز</b> · <b className="text-red-700">{u.sold} مباع</b>
                    </span>
                  ) : null;
                })()}
                {r.featured && <span className="rounded-full bg-sand/20 px-2 py-1 text-sand-dark">مميز</span>}
                {!r.published && <span className="rounded-full bg-red-50 px-2 py-1 text-red-600">مخفي</span>}
              </div>
            </Link>
          </li>
        ))}
        {rows.length === 0 && <li className="p-10 text-center text-ink-soft">ما فيه عقارات، أضف أول عقار</li>}
      </ul>
    </>
  );
}
