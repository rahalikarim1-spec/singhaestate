import Link from "next/link";
import type { Ctx } from "@/types";
import { href as lhref, t } from "@/lib/i18n";
import type { MetricDef } from "@/content/types";
import { T } from "./T";
import { EvidenceBadge } from "./EvidenceBadge";

export function MetricCard({ m, ctx, dark = false }: { m: MetricDef; ctx: Ctx; dark?: boolean }) {
  const L = ctx.locale;
  return (
    <article className={`flex h-full flex-col p-5 ${dark ? "border border-white/15 bg-white/[0.04]" : "thin-border bg-white"}`}>
      <p className={`font-display num text-4xl ${dark ? "text-gold" : "text-forest"}`}>{m.value}</p>
      <h3 className="mt-2 text-sm font-semibold"><T b={m.label} ctx={ctx} /></h3>
      <dl className={`mt-3 space-y-1.5 text-xs ${dark ? "text-ivory/75" : "text-graphite/80"}`}>
        <div><dt className="inline font-semibold">{t(L, "common.source")}: </dt><dd className="inline"><T b={m.source} ctx={{ ...ctx, bilingual: false }} /></dd></div>
        <div><dt className="inline font-semibold">{t(L, "common.observed")}: </dt><dd className="inline"><T b={m.date} ctx={{ ...ctx, bilingual: false }} /></dd></div>
        <div><dt className="inline font-semibold">{t(L, "common.definition")}: </dt><dd className="inline"><T b={m.definition} ctx={{ ...ctx, bilingual: false }} /></dd></div>
      </dl>
      {m.caution && <p className={`mt-2 text-xs italic ${dark ? "text-soft-gold" : "text-gold-ink"}`}><T b={m.caution} ctx={{ ...ctx, bilingual: false }} /></p>}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
        <EvidenceBadge status={m.status} locale={L} />
        <Link href={lhref(L, m.href)} className={`text-xs underline underline-offset-4 ${dark ? "text-gold" : "text-gold-ink"}`}>{t(L, "common.viewAnalysis")} →</Link>
      </div>
    </article>
  );
}
