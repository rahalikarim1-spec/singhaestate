import Link from "next/link";
import { ArrowRight, AlertTriangle, Info, Scale } from "lucide-react";
import type { Ctx } from "@/types";
import { href as lhref, t } from "@/lib/i18n";
import type { Block } from "@/content/types";
import { childrenOf } from "@/content/registry";
import { data, findingById } from "@/lib/data";
import { T } from "../shared/T";
import { FindingCard } from "../shared/FindingCard";
import { MetricCard } from "../shared/MetricCard";
import { SourceLink } from "../shared/SourceLink";
import { Disclaimer } from "../shared/Disclaimer";
import { ComponentBlock } from "./ComponentBlock";

const isExternal = (h: string) => /^https?:/.test(h);

function H({ title, ctx }: { title?: { en: string; ar: string }; ctx: Ctx }) {
  return title ? <h2 className="font-display mb-6 text-3xl text-forest md:text-4xl"><T b={title} ctx={ctx} as="span" /></h2> : null;
}

export function BlockView({ block, ctx, slug }: { block: Block; ctx: Ctx; slug: string }) {
  const L = ctx.locale;
  switch (block.type) {
    case "lead":
      return <p className="font-display max-w-4xl text-2xl leading-snug text-forest md:text-3xl"><T b={block.text} ctx={ctx} /></p>;
    case "text":
      return (
        <div className="max-w-4xl">
          <H title={block.title} ctx={ctx} />
          <div className="prose-sg text-[17px]">{block.body.map((p, i) => <p key={i}><T b={p} ctx={ctx} as="span" /></p>)}</div>
        </div>
      );
    case "bullets":
      return (
        <div className="max-w-4xl">
          {block.title && <h3 className="font-display mb-4 text-2xl text-forest"><T b={block.title} ctx={ctx} /></h3>}
          <ul className="space-y-3">
            {block.items.map((it, i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden className={`mt-2.5 h-1.5 w-1.5 shrink-0 ${block.tone === "dont" ? "bg-[#9a4b2a]" : "bg-warm-gold"}`} />
                <span><T b={it} ctx={ctx} /></span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "callout": {
      const Icon = block.tone === "warn" ? AlertTriangle : block.tone === "legal" ? Scale : Info;
      const tone = block.tone === "warn" ? "border-[#c28a4e] bg-[#fbf2e6]" : "border-warm-gold bg-white";
      return (
        <aside role="note" className={`thin-border max-w-4xl border-s-4 p-5 ${tone}`}>
          <div className="flex gap-3">
            <Icon size={20} aria-hidden className="mt-0.5 shrink-0 text-gold-ink" />
            <div>
              {block.title && <p className="mb-1 font-semibold text-forest"><T b={block.title} ctx={ctx} /></p>}
              <p className="text-[15px]"><T b={block.text} ctx={ctx} /></p>
            </div>
          </div>
        </aside>
      );
    }
    case "metrics":
      return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{block.items.map((m) => <MetricCard key={m.label.en} m={m} ctx={ctx} />)}</div>;
    case "findings":
      return (
        <div>
          <H title={block.title} ctx={ctx} />
          <div className="grid gap-6">
            {block.ids.map((id) => { const f = findingById(id); return f ? <FindingCard key={id} f={f} ctx={ctx} /> : null; })}
          </div>
        </div>
      );
    case "cards":
      return (
        <div>
          <H title={block.title} ctx={ctx} />
          <div className={`grid gap-4 sm:grid-cols-2 ${block.cols === 4 ? "xl:grid-cols-4" : block.cols === 3 ? "lg:grid-cols-3" : ""}`}>
            {block.items.map((c, i) => {
              const inner = (
                <>
                  {c.tag && <p className="tracking-eyebrow mb-2 text-[11px] font-semibold uppercase text-gold-ink"><T b={c.tag} ctx={ctx} /></p>}
                  <h3 className="font-display text-xl text-forest"><T b={c.title} ctx={ctx} /></h3>
                  <p className="mt-2 text-[15px] text-graphite/90"><T b={c.body} ctx={ctx} /></p>
                  {c.href && <span className="mt-4 inline-flex items-center gap-1 text-sm text-gold-ink">{t(L, "common.learnMore")} <ArrowRight size={14} aria-hidden className="rtl:rotate-180" /></span>}
                </>
              );
              return c.href ? (
                <Link key={i} href={lhref(L, c.href)} className="thin-border block bg-white p-6 transition hover:border-warm-gold">{inner}</Link>
              ) : (
                <div key={i} className="thin-border bg-white p-6">{inner}</div>
              );
            })}
          </div>
        </div>
      );
    case "table":
      return (
        <div>
          <H title={block.title} ctx={ctx} />
          <div className="table-wrap thin-border bg-white" tabIndex={0} role="region" aria-label={block.title ? block.title[L] : undefined}>
            <table className="w-full min-w-[34rem] border-collapse text-start text-[15px]">
              <thead><tr className="bg-forest text-ivory">{block.head.map((h, i) => <th key={i} scope="col" className="px-4 py-3 text-start text-sm font-semibold"><T b={h} ctx={{ ...ctx, bilingual: false }} /></th>)}</tr></thead>
              <tbody>
                {block.rows.map((r, i) => (
                  <tr key={i} className="border-t border-warm-grey align-top">
                    {r.map((c, j) => (j === 0 ? <th key={j} scope="row" className="px-4 py-3 text-start font-semibold text-forest"><T b={c} ctx={ctx} /></th> : <td key={j} className="px-4 py-3"><T b={c} ctx={ctx} /></td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-graphite/60 md:hidden">{t(L, "table.scrollHint")}</p>
          {block.note && <p className="mt-2 text-sm text-graphite/70"><T b={block.note} ctx={ctx} /></p>}
        </div>
      );
    case "links":
      return (
        <div className="max-w-4xl">
          {block.title && <h3 className="font-display mb-4 text-2xl text-forest"><T b={block.title} ctx={ctx} /></h3>}
          <ul className="grid gap-2 sm:grid-cols-2">
            {block.items.map((it, i) => (
              <li key={i} className="thin-border bg-white px-4 py-3">
                {isExternal(it.href) ? <SourceLink href={it.href} locale={L}><T b={it.label} ctx={ctx} /></SourceLink> : <Link href={lhref(L, it.href)} className="inline-flex items-center gap-1.5 underline underline-offset-4"><T b={it.label} ctx={ctx} /> <ArrowRight size={14} aria-hidden className="rtl:rotate-180" /></Link>}
                {it.note && <p className="mt-1 text-xs text-graphite/70"><T b={it.note} ctx={ctx} /></p>}
              </li>
            ))}
          </ul>
        </div>
      );
    case "children": {
      const kids = childrenOf(slug);
      return (
        <div>
          <H title={block.title} ctx={ctx} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {kids.map((k) => (
              <Link key={k.slug} href={lhref(L, k.slug)} className="thin-border group block bg-white p-6 transition hover:border-warm-gold">
                <h3 className="font-display text-xl text-forest"><T b={k.title} ctx={ctx} /></h3>
                <p className="mt-2 text-[15px] text-graphite/85"><T b={k.summary} ctx={{ ...ctx, bilingual: false }} /></p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-gold-ink">{t(L, "common.learnMore")} <ArrowRight size={14} aria-hidden className="rtl:rotate-180" /></span>
              </Link>
            ))}
          </div>
        </div>
      );
    }
    case "sources": {
      const items = data.legalSources.sources.filter((s) => block.ids.includes(s.id));
      return (
        <div className="max-w-4xl">
          <h3 className="font-display mb-3 text-2xl text-forest">{block.title ? <T b={block.title} ctx={ctx} /> : t(L, "common.officialSource")}</h3>
          <ul className="space-y-2">
            {items.map((s) => (
              <li key={s.id} className="thin-border flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3 text-sm">
                <span><SourceLink href={s.url} locale={L}><T b={s.title} ctx={{ ...ctx, bilingual: false }} /></SourceLink> <span className="text-graphite/60">— {s.authority}</span></span>
                <span className="text-xs text-graphite/70">{t(L, "common.lastVerified")}: {t(L, "status.pending")}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }
    case "disclaimer":
      return <Disclaimer ctx={ctx} />;
    case "component":
      return <ComponentBlock name={block.name} props={block.props} ctx={ctx} slug={slug} />;
  }
}
