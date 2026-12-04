/** Reconciles expected research files vs files present; writes docs/data-reconciliation-report.md */
import fs from "node:fs";
import { researchManifest } from "../src/lib/data/research";
import { data } from "../src/lib/data";
const m = researchManifest();
const rep = JSON.parse(fs.readFileSync("data/keyword-import-report.json", "utf8"));
const L = [
  "# Data Reconciliation Report", "", `Generated: ${new Date().toISOString()}`, "",
  "## Expected research files", "", "| File | Folder | Present | Note |", "|---|---|---|---|",
  ...m.expected.map((e) => `| ${e.file} | ${e.dir} | ${e.present ? "yes" : "**MISSING**"} | ${e.description} |`), "",
  "## Referenced without a file name", "", ...m.unnamed.map((u) => `- ${u}`), "",
  "## Keyword dataset", "", `- Source: ${rep.generatedFrom}`, `- Rows: ${rep.seedRows} (WW ${rep.byScope.ww}, GCC ${rep.byScope.gcc}); EN ${rep.byLanguage.en}, AR ${rep.byLanguage.ar}`, `- Original export: ${rep.originalExport}`, "",
  "## Evidence records", "", `- ${data.evidence.length} records; ${data.evidence.filter((e) => e.verification_status === "verified-official").length} verified against an official source; the rest are user observations, third-party estimates, historical, illustrative or pending.`,
  "- Findings referencing evidence not yet verified are displayed with their status badge; none is presented as confirmed.", "",
  "## Assumptions to confirm", "", "- Screenshot-to-dataset mapping for Meta and GCC images was inferred from timestamps only.", "- The meaning of any bare figure such as \"14\" in the brief is NOT interpreted.", "",
];
fs.writeFileSync("docs/data-reconciliation-report.md", L.join("\n"));
console.log(`reconcile: ${m.expected.filter((e) => !e.present).length}/${m.expected.length} expected files missing; wrote docs/data-reconciliation-report.md`);
