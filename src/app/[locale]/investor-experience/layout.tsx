import { cookies } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, mkCtx, t, href as lhref, other } from "@/lib/i18n";
import { quickActions } from "@/content/registry";
import { StrategicNavigator } from "@/components/layout/StrategicNavigator";

const NAVI: [string, string, string][] = [
  ["investor-experience/properties", "Properties", "العقارات"], ["investor-experience/guides/why-thailand", "Why Thailand", "لماذا تايلاند"],
  ["investor-experience/guides/foreign-ownership", "Ownership Guide", "دليل التملك"], ["investor-experience/guides/ltr-visa", "Residency", "الإقامة"],
  ["investor-experience/guides/buying-process", "Buying Process", "إجراءات الشراء"], ["investor-experience/consultation", "Private Consultation", "استشارة خاصة"],
];

export default async function InvestorLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const bi = (await cookies()).get("sg_bi")?.value === "1";
  const ctx = mkCtx(locale, bi);
  const L = locale;
  return (
    <>
      <div className="no-print bg-gold px-4 py-2 text-center text-xs font-semibold text-forest">{t(L, "demo.label")}</div>
      <header className="sticky top-0 z-40 border-b border-warm-gold/40 bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 md:px-8">
          <Link href={lhref(L, "investor-experience")} className="font-display text-lg text-forest">Singha Estate <span className="text-xs text-gold-ink">· {t(L, "common.concept")}</span></Link>
          <nav aria-label={t(L, "nav.primary")} className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {NAVI.map(([s, en, ar]) => <Link key={s} href={lhref(L, s)} className="hover:text-gold-ink">{L === "ar" ? ar : en}</Link>)}
          </nav>
          <div className="ms-auto flex items-center gap-3 text-sm">
            <Link href={`/${other(L)}/investor-experience`} className="underline underline-offset-4" lang={other(L)}>{t(L, "nav.language")}</Link>
            <Link href={lhref(L, "")} className="bg-forest px-4 py-2 font-medium text-ivory hover:bg-deep">{t(L, "toolbar.backToStrategic")}</Link>
          </div>
        </div>
      </header>
      {children}
      <footer className="bg-forest px-4 py-10 text-xs text-ivory/80 md:px-8"><div className="mx-auto max-w-[1440px]"><p>{t(L, "common.notOfficial")}</p><p className="mt-2">{t(L, "legal.disclaimer")}</p><p className="mt-2">{ctx.locale === "ar" ? "صور تصورية فقط." : "Conceptual imagery only."}</p></div></footer>
      <StrategicNavigator locale={L} label={t(L, "navigator.label")} items={[{ slug: "", label: t(L, "navigator.overview") }, { slug: "investor-experience", label: t(L, "navigator.investor") }, { slug: "opportunity/ownership", label: t(L, "navigator.ownership") }, { slug: "evidence", label: t(L, "navigator.evidence") }]}
        contextualLabel={t(L, "navigator.contextual")} quick={quickActions()} evidenceLabel={t(L, "present.evidence")} />
    </>
  );
}
