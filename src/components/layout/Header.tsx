import { Suspense } from "react";
import type { Ctx } from "@/types";
import { t } from "@/lib/i18n";
import { NAV, childrenOf, pageTitle } from "@/content/registry";
import { HeaderNav, type HeaderLabels, type NavItem } from "./HeaderNav";

export function Header({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const nav: NavItem[] = NAV.map((n) => ({
    key: n.key, slug: n.slug, label: t(L, `nav.${n.key}`),
    children: n.slug ? childrenOf(n.slug).map((c) => ({ slug: c.slug, label: c.title[L] })) : [],
  }));
  const labels: HeaderLabels = {
    brand: t(L, "brand.short"), sub: t(L, "common.confidential").split("—")[0].trim(), menu: t(L, "nav.menu"), close: t(L, "nav.close"), primary: t(L, "nav.primary"),
    language: t(L, "nav.language"), bilingualOn: t(L, "bilingual.on"), bilingualOff: t(L, "bilingual.off"), presentation: t(L, "nav.presentation"), logout: t(L, "nav.logout"),
    about: t(L, "nav.about"), evidence: t(L, "nav.evidence"), methodology: t(L, "nav.methodology"), skip: t(L, "nav.skip"),
  };
  void pageTitle;
  return (
    <Suspense fallback={<div className="h-16 bg-forest" />}>
      <HeaderNav locale={L} nav={nav} labels={labels} bilingual={ctx.bilingual} />
    </Suspense>
  );
}
