import en from "@messages/en.json";
import ar from "@messages/ar.json";
import type { Bi, Ctx, Locale } from "@/types";
import { LOCALES } from "@/types";

export const dictionaries = { en, ar } as const;
export type Dict = typeof en;

export function isLocale(v: string): v is Locale {
  return (LOCALES as string[]).includes(v);
}
export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");
export const other = (l: Locale): Locale => (l === "en" ? "ar" : "en");

/** Pick a bilingual string in the active locale. */
export const pick = (b: Bi, l: Locale) => b[l];

/** Dictionary lookup by dotted key, e.g. t("en","nav.overview"). Falls back to the key (caught by the i18n check). */
export function t(l: Locale, key: string): string {
  const parts = key.split(".");
  let cur: unknown = dictionaries[l];
  for (const p of parts) {
    if (cur && typeof cur === "object" && p in (cur as Record<string, unknown>)) cur = (cur as Record<string, unknown>)[p];
    else return key;
  }
  return typeof cur === "string" ? cur : key;
}

export const mkCtx = (locale: Locale, bilingual = false): Ctx => ({ locale, bilingual });

/** Locale-aware href: /en/intelligence ... Accepts "/", "/intelligence", "intelligence". */
export function href(l: Locale, path: string): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const clean = path.replace(/^\/+/, "").replace(/\/+$/, "");
  return clean ? `/${l}/${clean}` : `/${l}`;
}

/** Number formatting that keeps Western digits (consistent with Gulf business usage) in both locales. */
export const num = (n: number, l: Locale, digits = 0) =>
  new Intl.NumberFormat(l === "ar" ? "ar-u-nu-latn" : "en-US", { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);
