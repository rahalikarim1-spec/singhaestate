export type Locale = "en" | "ar";
export const LOCALES: Locale[] = ["en", "ar"];
export const DEFAULT_LOCALE: Locale = "en";

/** Bilingual string. Every customer-visible text exists in both languages. */
export type Bi = { en: string; ar: string };

export type EvidenceStatus =
  | "verified-official"
  | "user-observation"
  | "third-party"
  | "hypothesis"
  | "pending"
  | "historical"
  | "illustrative";

export interface Ctx {
  locale: Locale;
  bilingual: boolean;
}

export interface Link {
  label: Bi;
  href: string;
  external?: boolean;
}
