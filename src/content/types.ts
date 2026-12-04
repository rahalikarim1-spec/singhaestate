import type { Bi, EvidenceStatus } from "@/types";

export const B = (en: string, ar: string): Bi => ({ en, ar });
export const same = (s: string): Bi => ({ en: s, ar: s });

export interface MetricDef {
  value: string; label: Bi; source: Bi; date: Bi; definition: Bi; status: EvidenceStatus; href: string; caution?: Bi;
}

export type Block =
  | { type: "lead"; text: Bi }
  | { type: "text"; title?: Bi; body: Bi[] }
  | { type: "bullets"; title?: Bi; items: Bi[]; tone?: "do" | "dont" }
  | { type: "callout"; tone: "note" | "warn" | "legal"; title?: Bi; text: Bi }
  | { type: "metrics"; items: MetricDef[] }
  | { type: "findings"; title?: Bi; ids: string[] }
  | { type: "cards"; title?: Bi; cols?: 2 | 3 | 4; items: { title: Bi; body: Bi; href?: string; tag?: Bi }[] }
  | { type: "table"; title?: Bi; head: Bi[]; rows: Bi[][]; note?: Bi }
  | { type: "links"; title?: Bi; items: { label: Bi; href: string; note?: Bi }[] }
  | { type: "children"; title?: Bi }
  | { type: "sources"; title?: Bi; ids: string[] }
  | { type: "disclaimer" }
  | { type: "component"; name: string; props?: Record<string, unknown> };

export type Section = "overview" | "intelligence" | "opportunity" | "strategy" | "investor" | "partnership" | "meta";

export interface PageDef {
  slug: string;
  section: Section;
  title: Bi;
  summary: Bi;
  eyebrow?: Bi;
  blocks: Block[];
  related?: { content?: string[]; strategies?: string[]; evidence?: string[] };
  next?: string; // next recommended step (slug)
  legal?: boolean;
}
