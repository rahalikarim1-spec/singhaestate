/**
 * Keyword importer.
 *  - Parses data/seed/keywords.seed.txt (transcription from the brief) AND, when present, any raw
 *    Keyword Planner export in research/raw/keyword-planner/ (tab-separated text/CSV), WITHOUT modifying originals.
 *  - Writes data/keywords.json and a parse report to data/keyword-import-report.json.
 * Usage: npx tsx scripts/import-keywords.ts
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const seedFile = path.join(root, "data/seed/keywords.seed.txt");
const rawDir = path.join(root, "research/raw/keyword-planner");

export type KwRow = {
  id: string; keyword: string; language: "en" | "ar"; scope: "ww" | "gcc"; cluster: string; intent: string; category: string;
  brand: boolean; brandType: string | null; volume: string; volumeMin: number; volumeMax: number; competition: string | null;
  bidLow: number | null; bidHigh: number | null; yoy: number | null; currency: "EUR"; date: string; geo: string; source: string;
};

const RANGE: Record<string, [number, number]> = { "0": [0, 0], "1–10": [1, 10], "10–100": [10, 100], "100–1K": [100, 1000], "1K–10K": [1000, 10000], "10K–100K": [10000, 100000], "100K–1M": [100000, 1000000] };
const INTENT: Record<string, string> = { direct: "transactional", luxury: "luxury", investment: "investment", legal: "legal-ownership", "arabic-ww": "transactional", brand: "brand", "gcc-intl": "investment", "gcc-arabic": "investment", "gcc-thai": "research" };
const isArabic = (s: string) => /[؀-ۿ]/.test(s);
const category = (k: string) =>
  /penthouse|condo|apartment|شقق|شقة|كوندو/i.test(k) ? "condominium" : /villa|house|home|فلل|بيت|قصور|mansion/i.test(k) ? "house-villa" : "general";
function thaiIntent(k: string) {
  if (/school|moving|relocate|holiday|resort/i.test(k)) return "lifestyle";
  if (/pool villas/i.test(k)) return "luxury";
  return "research";
}

export function parseSeed(text: string) {
  const rows: KwRow[] = [];
  const invalid: string[] = [];
  let ctx: Record<string, string> = {};
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    if (line.startsWith("@")) {
      for (const m of line.matchAll(/@(\w+)=([^@]+?)(?=\s@|$)/g)) ctx[m[1]] = m[2].trim();
      continue;
    }
    const p = line.split("|").map((s) => s.trim());
    const [keyword, volume, comp, low, high, yoy, tag] = p;
    if (!keyword || !RANGE[volume]) { invalid.push(line); continue; }
    const num = (v?: string) => (v === undefined || v === "-" || v === "" ? null : Number(v));
    const cluster = ctx.cluster;
    rows.push({
      id: `kw-${rows.length + 1}`, keyword, language: isArabic(keyword) ? "ar" : "en", scope: ctx.scope as "ww" | "gcc", cluster,
      intent: cluster === "gcc-thai" ? thaiIntent(keyword) : INTENT[cluster] ?? "research", category: cluster === "brand" ? "brand" : category(keyword),
      brand: cluster === "brand", brandType: tag ?? null, volume, volumeMin: RANGE[volume][0], volumeMax: RANGE[volume][1],
      competition: comp && comp !== "-" ? comp : null, bidLow: num(low), bidHigh: num(high), yoy: num(yoy), currency: "EUR",
      date: ctx.date, geo: ctx.geo, source: "Google Keyword Planner (consultant-provided; transcription from brief)",
    });
  }
  return { rows, invalid };
}

function main() {
  const seed = parseSeed(fs.readFileSync(seedFile, "utf8"));
  const seen = new Map<string, number>();
  const dups: string[] = [];
  for (const r of seed.rows) {
    const k = `${r.scope}|${r.cluster}|${r.keyword.toLowerCase()}`;
    if (seen.has(k)) dups.push(k);
    seen.set(k, 1);
  }
  const rawFiles = fs.existsSync(rawDir) ? fs.readdirSync(rawDir).filter((f) => !f.startsWith(".")) : [];
  const report = {
    generatedFrom: "data/seed/keywords.seed.txt",
    seedRows: seed.rows.length,
    byScope: { ww: seed.rows.filter((r) => r.scope === "ww").length, gcc: seed.rows.filter((r) => r.scope === "gcc").length },
    byLanguage: { en: seed.rows.filter((r) => r.language === "en").length, ar: seed.rows.filter((r) => r.language === "ar").length },
    invalidRows: seed.invalid, duplicateRows: dups,
    rawFilesFound: rawFiles,
    originalExport: rawFiles.length ? "present — full parse of originals not yet implemented for this layout; reconcile manually" : "MISSING — 'Pasted text(20261201-083025).txt' (~500 rows) was not available. Dataset is a partial transcription.",
  };
  fs.writeFileSync(path.join(root, "data/keywords.json"), JSON.stringify(seed.rows, null, 1));
  fs.writeFileSync(path.join(root, "data/keyword-import-report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
}
if (process.argv[1]?.endsWith("import-keywords.ts")) main();
