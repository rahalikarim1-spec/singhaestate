import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-forest px-4 text-ivory">
      <div className="max-w-lg text-center">
        <p className="font-display text-7xl text-gold">404</p>
        <h1 className="font-display mt-4 text-3xl">Page not found · الصفحة غير موجودة</h1>
        <p className="mt-3 text-ivory/80">The page you requested does not exist in this presentation.</p>
        <p className="mt-1 text-ivory/80" dir="rtl" lang="ar">الصفحة المطلوبة غير موجودة في هذا العرض.</p>
        <div className="mt-8 flex justify-center gap-4"><Link href="/en" className="bg-gold px-5 py-3 font-medium text-forest">Overview</Link><Link href="/ar" className="border border-gold px-5 py-3 text-gold">نظرة عامة</Link></div>
      </div>
    </main>
  );
}
