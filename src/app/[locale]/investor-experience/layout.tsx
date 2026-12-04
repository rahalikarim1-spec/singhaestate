import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t, href as lhref } from "@/lib/i18n";
import { DemoBar } from "@/components/layout/DemoBar";

const NAVI: [string, string, string][] = [
  ["#property", "The Residence", "المشروع"], ["#location", "Location", "الموقع"], ["#ownership", "Ownership", "التملك"],
  ["#residence", "Residence", "الإقامة"], ["#process", "Buying Process", "إجراءات الشراء"], ["#faq", "FAQ", "الأسئلة الشائعة"], ["#consultation", "Private Consultation", "استشارة خاصة"],
];

export default async function InvestorLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const L = locale;
  const root = lhref(L, "investor-experience");
  return (
    <>
      <Suspense fallback={<div className="h-9 bg-forest" />}><DemoBar /></Suspense>
      <header className="sticky top-0 z-40 border-b border-forest/10 bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-8 gap-y-2 px-5 py-4 md:px-10">
          <Link href={root} className="font-display text-xl">Singha Estate</Link>
          <nav className="flex flex-wrap gap-x-6 gap-y-1 text-sm">{NAVI.map(([s, en, ar]) => <Link key={s} href={`${root}${s}`} className="hover:text-gold-ink">{L === "ar" ? ar : en}</Link>)}</nav>
        </div>
      </header>
      {children}
      <footer className="bg-stone px-5 py-10 text-xs text-forest/70 md:px-10"><div className="mx-auto max-w-[1200px]"><p>{t(L, "common.notOfficial")}</p><p className="mt-2">{t(L, "legal.disclaimer")}</p></div></footer>
    </>
  );
}
