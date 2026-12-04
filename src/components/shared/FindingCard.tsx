import Link from "next/link";
import type { Ctx } from "@/types";
import { href as lhref, t } from "@/lib/i18n";
import { evidenceById, type Finding } from "@/lib/data";
import { pageTitle } from "@/content/registry";
import { T } from "./T";
import { EvidenceBadge } from "./EvidenceBadge";

export function FindingCard({ f, ctx }: { f: Finding; ctx: Ctx }) {
  const L = ctx.locale;
  const rows: [string, React.ReactNode][] = [
    ["finding.evidence", <T key="e" b={f.evidence} ctx={ctx} />],
    ["finding.observation", <T key="o" b={f.observation} ctx={ctx} />],
    ["finding.interpretation", <T key="i" b={f.interpretation} ctx={ctx} />],
    ["finding.implication", <T key="m" b={f.implication} ctx={ctx} />],
    ["finding.recommendation", <T key="r" b={f.recommendation} ctx={ctx} />],
    ["finding.impact", <T key="t" b={f.impact} ctx={ctx} />],
    ["finding.limitations", <T key="l" b={f.limitation} ctx={ctx} />],
  ];
  return (
    <article id={f.id} className="thin-border bg-white p-6 md:p-8">
      <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="tracking-eyebrow text-[11px] font-semibold uppercase text-gold-ink">{f.id} · {t(L, "finding.priority")}: {t(L, `finding.${f.priority}`)}</p>
          <h3 className="font-display mt-1 text-2xl text-forest"><T b={f.title} ctx={ctx} /></h3>
        </div>
        <EvidenceBadge status={f.status} locale={L} />
      </header>
      <dl className="grid gap-x-8 gap-y-4 md:grid-cols-[11rem_1fr]">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="tracking-eyebrow pt-0.5 text-[11px] font-semibold uppercase text-gold-ink">{t(L, k)}</dt>
            <dd className="text-[15px]">{v}</dd>
          </div>
        ))}
      </dl>
      <footer className="rule mt-6 flex flex-wrap gap-x-6 gap-y-2 pt-4 text-sm">
        <span className="text-forest/70">{t(L, "finding.relatedEvidence")}:</span>
        {f.evidenceIds.map((id) => (
          <Link key={id} href={`${lhref(L, "evidence")}#${id}`} className="underline underline-offset-4 hover:text-gold-ink">
            {id}{evidenceById(id) ? "" : " ⚠"}
          </Link>
        ))}
        <span className="text-forest/70">{t(L, "finding.relatedOpportunity")}:</span>
        <Link href={lhref(L, f.opportunity)} className="underline underline-offset-4 hover:text-gold-ink"><T b={pageTitle(f.opportunity)} ctx={{ ...ctx, bilingual: false }} /></Link>
        <span className="text-forest/70">{t(L, "finding.relatedStrategy")}:</span>
        <Link href={lhref(L, f.strategy)} className="underline underline-offset-4 hover:text-gold-ink"><T b={pageTitle(f.strategy)} ctx={{ ...ctx, bilingual: false }} /></Link>
      </footer>
    </article>
  );
}
