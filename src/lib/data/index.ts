import type { Bi, EvidenceStatus } from "@/types";
import fs from "node:fs";
import path from "node:path";
import company from "@data/company.json";
import financials from "@data/financials.json";
import properties from "@data/properties.json";
import digitalAssets from "@data/digital-assets.json";
import footprint from "@data/digital-footprint.json";
import technicalSeo from "@data/technical-seo.json";
import semrush from "@data/semrush.json";
import keywords from "@data/keywords.json";
import gccMarkets from "@data/gcc-markets.json";
import competitors from "@data/competitors.json";
import metaAds from "@data/meta-ads.json";
import googleAds from "@data/google-ads.json";
import legalSources from "@data/legal-sources.json";
import evidence from "@data/evidence.json";
import findings from "@data/findings.json";
import strategy from "@data/strategy.json";
import personas from "@data/buyer-personas.json";
import profile from "@data/professional-profile.json";
import commercial from "@data/commercial-framework.json";

export type Finding = {
  id: string; title: Bi; evidence: Bi; observation: Bi; interpretation: Bi; implication: Bi; recommendation: Bi; impact: Bi; limitation: Bi;
  evidenceIds: string[]; opportunity: string; strategy: string; status: EvidenceStatus; priority: "high" | "medium" | "low";
};
export type EvidenceRecord = {
  id: string; title_en: string; title_ar: string; category: string; source_name: string; source_url: string | null; observation_date: string | null;
  publication_date: string | null; measurement_period: string; geographic_scope: string; file_reference: string | null; description_en: string; description_ar: string;
  verification_status: EvidenceStatus; related_findings: string[]; related_routes: string[]; limitations: string;
};
export type KeywordRow = {
  id: string; keyword: string; language: "en" | "ar"; scope: "ww" | "gcc"; cluster: string; intent: string; category: string; brand: boolean; brandType: string | null;
  volume: string; volumeMin: number; volumeMax: number; competition: string | null; bidLow: number | null; bidHigh: number | null; yoy: number | null; currency: "EUR"; date: string; geo: string; source: string;
};

export const data = {
  company, financials, properties, digitalAssets, footprint, technicalSeo, semrush, gccMarkets, competitors, metaAds, googleAds, legalSources, strategy, personas, profile, commercial,
  keywords: keywords as KeywordRow[],
  evidence: evidence as EvidenceRecord[],
  findings: findings as unknown as Finding[],
};

export const findingById = (id: string) => data.findings.find((f) => f.id === id);
export const evidenceById = (id: string) => data.evidence.find((e) => e.id === id);

/** Private evidence files live outside /public, in research/evidence. Returns the files actually present. */
export function presentEvidenceFiles(): Set<string> {
  const dir = path.join(process.cwd(), "research", "evidence");
  try {
    return new Set(fs.readdirSync(dir).filter((f) => !f.startsWith(".")));
  } catch {
    return new Set();
  }
}
/** A record may list several file names separated by ';'. */
export const fileNames = (ref: string | null) => (ref ? ref.split(";").map((s) => s.trim()).filter(Boolean) : []);
