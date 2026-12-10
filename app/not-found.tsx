import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-32 text-center">
      <p className="text-6xl font-bold text-sand-dark">404</p>
      <h1 className="mt-4 text-2xl font-bold">الصفحة غير موجودة</h1>
      <Link href="/" className="mt-8 inline-block rounded-full bg-ink px-8 py-3 font-bold text-white">
        الرئيسية
      </Link>
    </div>
  );
}
