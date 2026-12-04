/** Imports SEMrush exports from research/raw/semrush/*.csv. No files present => reports awaiting state; nothing is invented. */
import fs from "node:fs";
import path from "node:path";
const dir = path.join(process.cwd(), "research/raw/semrush");
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.(csv|xlsx|png|txt)$/i.test(f)) : [];
if (!files.length) { console.log("import-semrush: no SEMrush files in research/raw/semrush — dataset remains 'awaiting source'. Nothing imported."); process.exit(0); }
const out: Record<string, number> = {};
for (const f of files.filter((f) => f.endsWith(".csv"))) { out[f] = Math.max(0, fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/).filter(Boolean).length - 1); }
console.log("Found files:", files.join(", "));
console.log("CSV data rows:", out);
console.log("Mapping CSV columns to data/semrush.json is a manual step: confirm scope (WW/TH/DE/GCC/SA/AE) per file first.");
