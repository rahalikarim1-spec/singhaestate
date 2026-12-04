import type { Bi, Ctx } from "@/types";
import { data, fileNames, presentEvidenceFiles } from "@/lib/data";
import { pageTitle } from "@/content/registry";
import { buyingSteps } from "@/content/legal-steps";
import { KeywordExplorer } from "../interactive/KeywordExplorer";
import { FinancialCharts } from "../interactive/FinancialCharts";
import { QuotaIllustration } from "../interactive/QuotaIllustration";
import { MarketSelector } from "../interactive/MarketSelector";
import { Funnel } from "../interactive/Funnel";
import { Simulator } from "../interactive/Simulator";
import { DemoForm } from "../interactive/DemoForm";
import { LegalTimeline } from "../interactive/LegalTimeline";
import { PortfolioGrid } from "../interactive/PortfolioGrid";
import { EvidenceLibrary, type EvRec } from "../interactive/EvidenceLibrary";
import * as S from "./Sections";
import { ResearchOverview, OpportunityOverview, StrategyPillars } from "./Executive";
import { InvestorLanding } from "./InvestorLanding";

export const ECOSYSTEM = [
  ["Research", "البحث", "Market intelligence with source and verification status for every claim.", "ذكاء السوق مع مصدر وحالة تحقق لكل ادعاء.", "intelligence"],
  ["Audience & Product Fit", "ملاءمة الجمهور والمنتج", "Match approved properties to validated buyer hypotheses.", "مواءمة العقارات المعتمدة مع فرضيات مشترين مُتحقَّق منها.", "opportunity/product-market-fit"],
  ["Demand Capture & Demand Creation", "التقاط الطلب وصناعته", "Search for existing intent; Meta, YouTube and editorial to create it.", "البحث للنية القائمة؛ وميتا ويوتيوب والتحرير لصناعتها.", "strategy/paid-media"],
  ["Arabic & English Investor Experience", "تجربة المستثمر بالعربية والإنجليزية", "Native pages written in each language, not translated.", "صفحات أصلية تُكتب بكل لغة ولا تُترجم.", "investor-experience"],
  ["Legal Education", "التثقيف القانوني", "Official-source-backed guides on ownership, residence and the buying process.", "أدلة مدعومة بمصادر رسمية عن التملك والإقامة وإجراءات الشراء.", "investor-experience/guides"],
  ["Qualified Consultation", "استشارة مؤهَّلة", "A private consultation request with qualification questions.", "طلب استشارة خاصة مع أسئلة تأهيل.", "investor-experience/consultation"],
  ["CRM", "إدارة علاقات العملاء (CRM)", "Every lead recorded with source, stage and qualification.", "تسجيل كل عميل محتمل مع المصدر والمرحلة والتأهيل.", "strategy/tracking-crm"],
  ["Developer Sales Team", "فريق مبيعات المطوّر", "Qualified handover to the developer's authorised sales process.", "تسليم مؤهَّل إلى عملية البيع المعتمدة لدى المطوّر.", "strategy/tracking-crm"],
  ["Commercial Measurement", "القياس التجاري", "Judge the pilot on qualified pipeline and attributed sales.", "الحكم على التجربة بخط الأعمال المؤهَّل والمبيعات المنسوبة.", "strategy/forecast"],
].map(([en, ar, pen, par, href], i) => ({ id: `e${i + 1}`, title: { en, ar } as Bi, purpose: { en: pen, ar: par } as Bi, href }));

export function ComponentBlock({ name, props, ctx, slug }: { name: string; props?: Record<string, unknown>; ctx: Ctx; slug: string }) {
  const L = ctx.locale;
  switch (name) {
    case "ResearchOverview": return <ResearchOverview ctx={ctx} />;
    case "OpportunityOverview": return <OpportunityOverview ctx={ctx} />;
    case "StrategyPillars": return <StrategyPillars ctx={ctx} />;
    case "CompanyDivisions": return <S.CompanyDivisions ctx={ctx} />;
    case "CompanyReferences": return <S.CompanyReferences ctx={ctx} />;
    case "FinancialCharts": return <FinancialCharts annual={data.financials.annual} other={data.financials.otherPeriods} locale={L} />;
    case "PortfolioGrid": return <PortfolioGrid projects={data.properties.projects} categories={data.properties.categories} note={data.properties.note as Bi} pilot={data.properties.pilot as Bi} ctx={ctx} investor={Boolean(props?.investor)} />;
    case "DigitalFootprint": return <S.DigitalFootprint ctx={ctx} />;
    case "DigitalAssets": return <S.DigitalAssets ctx={ctx} />;
    case "TechnicalSeoTable": return <S.TechnicalSeoTable ctx={ctx} />;
    case "SemrushModule": return <S.SemrushModule ctx={ctx} />;
    case "KeywordExplorer": return <KeywordExplorer rows={data.keywords} scope={(props?.scope as "ww" | "gcc" | "all") ?? "all"} locale={L} />;
    case "GccInterpretation": return <S.GccInterpretation ctx={ctx} />;
    case "MarketSelector": return <MarketSelector markets={data.gccMarkets.markets as never} fields={data.gccMarkets.profileFields as Bi[]} institutions={data.gccMarkets.researchInstitutions} ctx={ctx} />;
    case "CompetitorMatrix": return <S.CompetitorMatrix ctx={ctx} />;
    case "MetaOverview": return <S.MetaOverview ctx={ctx} />;
    case "CreativeConcepts": return <S.CreativeConcepts ctx={ctx} />;
    case "GoogleAdsStatus": return <S.GoogleAdsStatus ctx={ctx} />;
    case "SocialChannels": return <S.SocialChannels ctx={ctx} />;
    case "BuyerPersonas": return <S.BuyerPersonas ctx={ctx} />;
    case "OwnershipHeadline": return <S.OwnershipHeadline ctx={ctx} />;
    case "QuotaIllustration": return <QuotaIllustration locale={L} />;
    case "LTRCard": return <S.LTRCard ctx={ctx} />;
    case "LTRDistinctions": return <S.LTRDistinctions ctx={ctx} />;
    case "LegalTimeline": return <LegalTimeline steps={buyingSteps} ctx={ctx} />;
    case "FutureArchitecture": return <S.FutureArchitecture ctx={ctx} />;
    case "ExpansionMarkets": return <S.ExpansionMarkets ctx={ctx} />;
    case "Ecosystem": return <Funnel stages={ECOSYSTEM} ctx={ctx} chain heading={L === "ar" ? "منظومة الاستقطاب" : "The acquisition ecosystem"} />;
    case "Funnel": return <Funnel stages={data.strategy.funnel as never} ctx={ctx} />;
    case "TrackingArchitecture": return <S.TrackingArchitecture ctx={ctx} />;
    case "Simulator": return <Simulator presets={data.strategy.simPresets as never} note={data.strategy.simNote as Bi} ctx={ctx} />;
    case "Roadmap": return <S.Roadmap ctx={ctx} />;
    case "InvestorHero": return <S.InvestorHero ctx={ctx} slug={slug} />;
    case "InvestorHighlights": return <S.InvestorHighlights ctx={ctx} />;
    case "PropertyFeature": return <S.PropertyFeature ctx={ctx} />;
    case "ExtroIntro": return <S.ExtroIntro ctx={ctx} />;
    case "ConceptGallery": return <S.ConceptGallery ctx={ctx} />;
    case "ExtroLocation": return <S.ExtroLocation ctx={ctx} />;
    case "ConsultationCTA": return <S.ConsultationCTA ctx={ctx} />;
    case "DemoForm": return <DemoForm ctx={ctx} />;
    case "ServicesList": return <S.ServicesList ctx={ctx} />;
    case "ResponsibilitySplit": return <S.ResponsibilitySplit ctx={ctx} />;
    case "PricingFramework": return <S.PricingFramework ctx={ctx} />;
    case "NextSteps": return <S.NextSteps ctx={ctx} />;
    case "OpenItems": return <S.OpenItems ctx={ctx} />;
    case "PartnershipCTA": return <S.PartnershipCTA ctx={ctx} />;
    case "ProfessionalProfile": return <S.ProfessionalProfile ctx={ctx} />;
    case "Methodology": return <S.Methodology ctx={ctx} />;
    case "EvidenceLibrary": {
      const present = presentEvidenceFiles();
      const recs: EvRec[] = data.evidence.map((e) => ({
        id: e.id, title: L === "ar" ? e.title_ar : e.title_en, category: e.category, sourceName: e.source_name, sourceUrl: e.source_url, obs: e.observation_date, pub: e.publication_date,
        period: e.measurement_period, geo: e.geographic_scope, files: fileNames(e.file_reference).map((n) => ({ name: n, present: present.has(n) })), desc: L === "ar" ? e.description_ar : e.description_en,
        status: e.verification_status, findings: e.related_findings, routes: e.related_routes.map((r) => ({ slug: r, title: pageTitle(r)[L] })), limits: e.limitations,
      }));
      return <EvidenceLibrary records={recs} ctx={ctx} />;
    }
    default: return <p role="alert" className="border border-red-700 p-3 text-sm">Unknown component: {name}</p>;
  }
}
