/** Validates data files, evidence/finding integrity and i18n parity. Exit 1 on any error. */
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { pages } from "../src/content/registry";
import { data } from "../src/lib/data";
import en from "../messages/en.json";
import ar from "../messages/ar.json";

const errors: string[] = [];
const warn: string[] = [];
const err = (m: string) => errors.push(m);

const status = z.enum(["verified-official", "user-observation", "third-party", "hypothesis", "pending", "historical", "illustrative"]);
const Ev = z.object({ id: z.string().regex(/^EV-/), title_en: z.string().min(1), title_ar: z.string().min(1), category: z.string(), source_name: z.string(), verification_status: status, related_findings: z.array(z.string()), related_routes: z.array(z.string()), limitations: z.string() }).passthrough();
const Fi = z.object({ id: z.string().regex(/^F-\d+/), evidenceIds: z.array(z.string()), opportunity: z.string().optional(), strategy: z.string().optional() }).passthrough();
const Kw = z.object({ keyword: z.string().min(1) }).passthrough();

const parse = <T,>(name: string, s: z.ZodType<T>, v: unknown) => { const r = s.safeParse(v); if (!r.success) err(`${name}: ${r.error.issues.slice(0, 3).map((i) => i.path.join(".") + " " + i.message).join("; ")}`); };

for (const e of data.evidence) parse(`evidence ${e.id}`, Ev, e);
for (const f of data.findings) parse(`finding ${f.id}`, Fi, f);
for (const k of data.keywords.slice(0, 1000)) parse("keyword", Kw, k);

const evIds = new Set(data.evidence.map((e) => e.id));
if (evIds.size !== data.evidence.length) err("duplicate evidence IDs");
const fIds = new Set(data.findings.map((f) => f.id));
for (const f of data.findings) for (const id of f.evidenceIds) if (!evIds.has(id)) err(`finding ${f.id} cites unknown evidence ${id}`);
for (const e of data.evidence) for (const id of e.related_findings) if (!fIds.has(id)) err(`evidence ${e.id} cites unknown finding ${id}`);

const lIds = new Set(data.legalSources.sources.map((x) => x.id));
const slugs = new Set(pages.map((p) => p.slug));
if (slugs.size !== pages.length) err("duplicate page slugs");
for (const p of pages) {
  for (const id of p.related?.evidence ?? []) if (!evIds.has(id)) err(`page ${p.slug} cites unknown evidence ${id}`);
  for (const b of p.blocks) { if (b.type === "sources") for (const id of b.ids) if (!evIds.has(id) && !lIds.has(id)) err(`page ${p.slug} sources unknown ${id}`); if (b.type === "findings") for (const id of b.ids) if (!fIds.has(id)) err(`page ${p.slug} cites unknown finding ${id}`); }
}
for (const e of data.evidence) for (const r of e.related_routes) if (!slugs.has(r)) err(`evidence ${e.id} route ${r} not in registry`);

// evidence IDs hard-coded in components must exist
for (const f of ["src/components/sections/Executive.tsx", "src/components/sections/Sections.tsx", "src/components/sections/InvestorLanding.tsx"]) {
  for (const m of fs.readFileSync(f, "utf8").matchAll(/["' ·](EV-[A-Z0-9]+)/g)) if (!evIds.has(m[1])) err(`${f} cites unknown evidence ${m[1]}`);
}
// i18n parity
const flat = (o: unknown, p = ""): string[] => Object.entries(o as Record<string, unknown>).flatMap(([k, v]) => (v && typeof v === "object" ? flat(v, `${p}${k}.`) : [`${p}${k}`]));
const ek = new Set(flat(en)), ak = new Set(flat(ar));
for (const k of ek) if (!ak.has(k)) err(`ar.json missing key ${k}`);
for (const k of ak) if (!ek.has(k)) err(`en.json missing key ${k}`);
// every t(locale,"x") key used in src exists
const used = new Set<string>();
const walk = (d: string) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (/\.tsx?$/.test(f.name)) for (const m of fs.readFileSync(p, "utf8").matchAll(/\bt\(\s*\w+\s*,\s*["']([\w.]+)["']\s*\)/g)) used.add(m[1]); } };
walk(path.join(process.cwd(), "src"));
for (const k of used) if (!ek.has(k)) err(`t() uses missing key ${k}`);

// bilingual completeness on page content
const empty = (b: unknown, where: string) => { const x = b as { en?: string; ar?: string }; if (x && typeof x === "object" && "en" in x && "ar" in x && (!x.en?.trim() || !x.ar?.trim())) err(`empty en/ar at ${where}`); };
for (const p of pages) { empty(p.title, p.slug + ".title"); empty(p.summary, p.slug + ".summary"); }

// guard rails on forbidden claims
const forbidden: [RegExp, string][] = [[/guarantee[sd]? (sales|returns|roi)/i, "guarantee claim"], [/buying property (grants|gives) (an )?LTR/i, "property=LTR claim"]];
const blob = JSON.stringify(pages) + JSON.stringify(data.findings);
for (const [re, m] of forbidden) if (re.test(blob)) err(`forbidden claim pattern: ${m}`);
if (data.keywords.length < 500) warn.push(`keywords: ${data.keywords.length} rows (original ~500-row export missing; partial transcription)`);

console.log(`evidence ${evIds.size}, findings ${fIds.size}, pages ${pages.length}, keywords ${data.keywords.length}, i18n keys ${ek.size}, t() keys used ${used.size}`);
warn.forEach((w) => console.log("WARN", w));
if (errors.length) { errors.forEach((e) => console.error("ERROR", e)); process.exit(1); }
console.log("validate-data: OK");
