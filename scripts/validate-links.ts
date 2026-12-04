/** Internal link validation over the page registry; optional external check (--external) writes docs/link-verification-register.md */
import fs from "node:fs";
import { pages } from "../src/content/registry";
import { data } from "../src/lib/data";

const slugs = new Set(pages.map((p) => p.slug));
const errors: string[] = [];
const ext = new Map<string, string[]>();
const chk = (from: string, href: string) => {
  if (/^https?:\/\//.test(href)) { ext.set(href, [...(ext.get(href) ?? []), from]); return; }
  const clean = href.replace(/^\/+/, "").replace(/^(en|ar)(\/|$)/, "").split("#")[0].split("?")[0].replace(/\/$/, "");
  if (clean !== "" && !slugs.has(clean)) errors.push(`${from}: broken internal link "${href}"`);
};
for (const p of pages) {
  if (p.next) chk(p.slug + ".next", p.next);
  for (const k of ["content", "strategies"] as const) for (const s of p.related?.[k] ?? []) chk(`${p.slug}.related.${k}`, s);
  for (const b of p.blocks) {
    if (b.type === "links") for (const i of b.items) chk(p.slug, i.href);
    if (b.type === "cards") for (const i of b.items) if (i.href) chk(p.slug, i.href);
    if (b.type === "metrics") for (const m of b.items) chk(p.slug, m.href);
  }
}
for (const f of data.findings) { if (f.opportunity) chk(f.id, f.opportunity); if (f.strategy) chk(f.id, f.strategy); }
for (const e of data.evidence) if (e.source_url) chk(e.id, e.source_url);
for (const s of data.legalSources.sources) if (s.url) chk(s.id ?? "legal", s.url);

console.log(`internal pages ${slugs.size}, external URLs ${ext.size}`);
if (errors.length) { errors.forEach((e) => console.error("ERROR", e)); process.exit(1); }
console.log("validate-links (internal): OK");

if (process.argv.includes("--external")) {
  (async () => {
    const rows: string[] = ["# Link Verification Register", "", `Run: ${new Date().toISOString()}`, "", "| URL | Used by | Result |", "|---|---|---|"];
    for (const [url, by] of ext) {
      let r = "";
      try { const res = await fetch(url, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(12000) }); r = String(res.status); } catch (e) { r = "unreachable: " + (e as Error).message.slice(0, 50); }
      rows.push(`| ${url} | ${by.slice(0, 3).join(", ")} | ${r} — manual verification still required |`);
    }
    fs.writeFileSync("docs/link-verification-register.md", rows.join("\n") + "\n");
    console.log("wrote docs/link-verification-register.md");
  })();
}
