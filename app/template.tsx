// يتجدد مع كل صفحة: دخول ناعم عند التنقل بين الصفحات
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
