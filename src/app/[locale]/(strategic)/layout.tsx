import { cookies } from "next/headers";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isLocale, mkCtx, t } from "@/lib/i18n";
import { quickActions } from "@/content/registry";
import { Header } from "@/components/layout/Header";
import { ConfidentialFooter } from "@/components/layout/Footer";
import { PresentReturn } from "@/components/layout/PresentReturn";
import { StrategicNavigator } from "@/components/layout/StrategicNavigator";

const ITEMS: [string, string][] = [["", "navigator.overview"], ["intelligence", "navigator.intelligence"], ["opportunity/gcc-audience", "navigator.opportunity"], ["strategy", "navigator.strategy"], ["investor-experience", "navigator.investor"], ["opportunity/ownership", "navigator.ownership"], ["evidence", "navigator.evidence"], ["strategy/roadmap", "navigator.roadmap"], ["partnership", "navigator.partnership"]];

export default async function StrategicLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const bi = (await cookies()).get("sg_bi")?.value === "1";
  const ctx = mkCtx(locale, bi);
  return (
    <>
      <Header ctx={ctx} />
      <Suspense fallback={null}><PresentReturn locale={locale} label={t(locale, "present.back")} /></Suspense>
      {children}
      <ConfidentialFooter ctx={ctx} />
      <StrategicNavigator locale={locale} label={t(locale, "navigator.label")} items={ITEMS.map(([slug, k]) => ({ slug, label: t(locale, k) }))}
        contextualLabel={t(locale, "navigator.contextual")} quick={quickActions()} evidenceLabel={t(locale, "present.evidence")} />
    </>
  );
}
