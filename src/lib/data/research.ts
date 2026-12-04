import fs from "node:fs";
import path from "node:path";
import manifest from "@data/research-manifest.json";

/** Finds each expected research file under research/evidence or research/raw/** (originals are never modified). */
export function researchManifest() {
  const root = path.join(process.cwd(), "research");
  const found = new Set<string>();
  const walk = (dir: string) => {
    let entries: fs.Dirent[] = [];
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entries) {
      if (e.name.startsWith(".")) continue;
      if (e.isDirectory()) walk(path.join(dir, e.name));
      else found.add(e.name);
    }
  };
  walk(root);
  return { expected: manifest.expected.map((m) => ({ ...m, present: found.has(m.file) })), unnamed: manifest.unnamedExpected, totalFound: found.size };
}
