import type { Bi } from "@/types";
import { B, type PageDef } from "./types";
import { intelligencePages } from "./pages-intelligence";
import { opportunityPages } from "./pages-opportunity";
import { strategyPages } from "./pages-strategy";
import { investorPages } from "./pages-investor";
import { partnershipPages } from "./pages-partnership";

const HOME: PageDef = { slug: "", section: "overview", title: B("Overview", "نظرة عامة"), summary: B("Executive overview", "نظرة تنفيذية عامة"), blocks: [] };
const EXTRA: PageDef[] = [
  { slug: "bilingual", section: "meta", title: B("Bilingual Comparison", "المقارنة ثنائية اللغة"), summary: B("Arabic and English side by side: headlines, creative concepts, legal text and calls to action.", "العربية والإنجليزية جنباً إلى جنب: العناوين والمفاهيم الإبداعية والنصوص القانونية ودعوات اتخاذ الإجراء."), blocks: [] },
  { slug: "present", section: "meta", title: B("Presentation Mode", "وضع العرض"), summary: B("Distraction-free executive presentation.", "عرض تنفيذي خالٍ من المشتتات."), blocks: [] },
];

export const pages: PageDef[] = [HOME, ...intelligencePages, ...opportunityPages, ...strategyPages, ...investorPages, ...partnershipPages, ...EXTRA];
const map = new Map(pages.map((p) => [p.slug, p]));

export const getPage = (slug: string) => map.get(slug);
export const hasPage = (slug: string) => map.has(slug);
export const pageTitle = (slug: string): Bi => map.get(slug)?.title ?? { en: slug, ar: slug };
export const pageSummary = (slug: string): Bi => map.get(slug)?.summary ?? { en: "", ar: "" };

/** Direct children: slug "a" -> "a/x" (one extra segment). */
export function childrenOf(slug: string): PageDef[] {
  const depth = slug ? slug.split("/").length : 0;
  return pages.filter((p) => p.slug && (slug ? p.slug.startsWith(slug + "/") : true) && p.slug.split("/").length === depth + 1);
}

export type NavKey = "overview" | "intelligence" | "opportunity" | "strategy" | "investor" | "partnership";
export const NAV: { key: NavKey; slug: string }[] = [
  { key: "overview", slug: "" },
  { key: "intelligence", slug: "intelligence" },
  { key: "opportunity", slug: "opportunity" },
  { key: "strategy", slug: "strategy" },
  { key: "investor", slug: "investor-experience" },
  { key: "partnership", slug: "partnership" },
];

/** Top-level group of a slug, used for breadcrumbs and active nav state. */
export function topOf(slug: string): string {
  return slug.split("/")[0] ?? "";
}

/** Breadcrumb chain for a slug: ancestors that exist as pages. */
export function breadcrumbs(slug: string): { slug: string; title: Bi }[] {
  const segs = slug.split("/").filter(Boolean);
  const out: { slug: string; title: Bi }[] = [];
  for (let i = 1; i <= segs.length; i++) {
    const s = segs.slice(0, i).join("/");
    if (map.has(s)) out.push({ slug: s, title: pageTitle(s) });
  }
  return out;
}

/** Sequential previous/next within the page's top-level group (registry order). */
export function prevNext(slug: string): { prev?: PageDef; next?: PageDef } {
  const group = pages.filter((p) => p.slug && topOf(p.slug) === topOf(slug));
  const i = group.findIndex((p) => p.slug === slug);
  return { prev: i > 0 ? group[i - 1] : undefined, next: i >= 0 && i < group.length - 1 ? group[i + 1] : undefined };
}

/** Compact map for the Strategic Navigator: slug -> related quick actions (+ first evidence record). */
export type QuickMap = Record<string, { links: { slug: string; title: Bi }[]; evidence?: string }>;
export function quickActions(): QuickMap {
  const out: QuickMap = {};
  for (const p of pages) {
    if (!p.slug) continue;
    const list = [...(p.next ? [p.next] : []), ...(p.related?.strategies ?? []), ...(p.related?.content ?? [])].filter((s, i, a) => a.indexOf(s) === i && s !== p.slug && map.has(s)).slice(0, 4);
    out[p.slug] = { links: list.map((s) => ({ slug: s, title: pageTitle(s) })), evidence: p.related?.evidence?.[0] };
  }
  return out;
}
