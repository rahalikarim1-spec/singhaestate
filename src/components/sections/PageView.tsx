import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import type { Ctx } from "@/types";
import { href as lhref, t } from "@/lib/i18n";
import { getPage, pageTitle, prevNext } from "@/content/registry";
import { data } from "@/lib/data";
import { T } from "../shared/T";
import { Breadcrumbs } from "../layout/Breadcrumbs";
import { BlockView } from "./Blocks";
import { Disclaimer } from "../shared/Disclaimer";

export function PageView({ slug, ctx, variant = "strategic" }: { slug: string; ctx: Ctx; variant?: "strategic" | "investor" }) {
  const page = getPage(slug);
  if (!page) return null;
  const L = ctx.locale;
  const { prev, next } = prevNext(slug);
  const dark = variant === "strategic";
  const rel = page.related;
  const hasDisclaimerBlock = page.blocks.some((b) => b.type === "disclaimer");
  return (
    <>
      <section className={dark ? "bg-forest text-ivory" : "bg-ivory text-forest"}>
        <div className="mx-auto max-w-[1440px] px-4 pb-14 pt-8 md:px-8 md:pb-20 md:pt-10">
          <Breadcrumbs slug={slug} ctx={ctx} dark={dark} />
          {page.eyebrow && <p className={`tracking-eyebrow mt-10 text-xs font-semibold uppercase ${dark ? "text-gold" : "text-gold-ink"}`}><T b={page.eyebrow} ctx={{ ...ctx, bilingual: false }} /></p>}
          <h1 className={`font-display ${page.eyebrow ? "mt-3" : "mt-10"} max-w-5xl text-4xl md:text-6xl`}><T b={page.title} ctx={ctx} as="span" /></h1>
          <p className={`mt-6 max-w-3xl text-lg ${dark ? "text-ivory/80" : "text-graphite"}`}><T b={page.summary} ctx={ctx} /></p>
          <div className={`mt-8 h-px w-24 ${dark ? "bg-gold" : "bg-warm-gold"}`} />
        </div>
      </section>
      <main id="main" className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <div className="grid gap-14 md:gap-20">
          {page.blocks.map((b, i) => (
            <div key={i} className="reveal-static min-w-0"><BlockView block={b} ctx={ctx} slug={slug} /></div>
          ))}
        </div>
        {page.legal && !hasDisclaimerBlock && <Disclaimer ctx={ctx} />}

        {rel && (
          <section aria-label={t(L, "common.relatedContent")} className="rule mt-20 grid gap-10 pt-12 md:grid-cols-3">
            {rel.content && rel.content.length > 0 && <RelList title={t(L, "common.relatedContent")} slugs={rel.content} ctx={ctx} />}
            {rel.strategies && rel.strategies.length > 0 && <RelList title={t(L, "common.relatedStrategies")} slugs={rel.strategies} ctx={ctx} />}
            {rel.evidence && rel.evidence.length > 0 && (
              <div>
                <h2 className="tracking-eyebrow mb-3 text-xs font-semibold uppercase text-gold-ink">{t(L, "common.relatedEvidence")}</h2>
                <ul className="space-y-2 text-[15px]">
                  {rel.evidence.map((id) => {
                    const e = data.evidence.find((x) => x.id === id);
                    return <li key={id}><Link href={`${lhref(L, "evidence")}#${id}`} className="underline underline-offset-4 hover:text-gold-ink">{id} · {e ? (L === "ar" ? e.title_ar : e.title_en) : id}</Link></li>;
                  })}
                </ul>
              </div>
            )}
          </section>
        )}

        {page.next && (
          <aside className="mt-12 flex flex-wrap items-center justify-between gap-4 bg-forest p-6 text-ivory md:p-8">
            <div>
              <p className="tracking-eyebrow text-[11px] uppercase text-gold">{t(L, "common.nextStep")}</p>
              <p className="font-display mt-1 text-2xl"><T b={pageTitle(page.next)} ctx={{ ...ctx, bilingual: false }} /></p>
            </div>
            <Link href={lhref(L, page.next)} className="inline-flex items-center gap-2 border border-gold px-5 py-3 text-gold hover:bg-gold hover:text-forest">
              {t(L, "common.next")} <ArrowRight size={16} aria-hidden className="rtl:rotate-180" />
            </Link>
          </aside>
        )}
        <nav aria-label="Page navigation" className="no-print mt-10 flex flex-wrap items-center justify-between gap-4 text-sm">
          {prev ? <Link href={lhref(L, prev.slug)} className="inline-flex items-center gap-2 hover:text-gold-ink"><ArrowLeft size={16} aria-hidden className="rtl:rotate-180" /> <span><span className="block text-xs text-graphite/60">{t(L, "common.previous")}</span>{prev.title[L]}</span></Link> : <span />}
          <Link href={lhref(L, "")} className="underline underline-offset-4">{t(L, "common.backOverview")}</Link>
          {next ? <Link href={lhref(L, next.slug)} className="inline-flex items-center gap-2 text-end hover:text-gold-ink"><span><span className="block text-xs text-graphite/60">{t(L, "common.next")}</span>{next.title[L]}</span> <ArrowRight size={16} aria-hidden className="rtl:rotate-180" /></Link> : <span />}
        </nav>
      </main>
    </>
  );
}

function RelList({ title, slugs, ctx }: { title: string; slugs: string[]; ctx: Ctx }) {
  return (
    <div>
      <h2 className="tracking-eyebrow mb-3 text-xs font-semibold uppercase text-gold-ink">{title}</h2>
      <ul className="space-y-2 text-[15px]">
        {slugs.map((s) => (
          <li key={s}><Link href={lhref(ctx.locale, s)} className="underline underline-offset-4 hover:text-gold-ink">{pageTitle(s)[ctx.locale]}</Link></li>
        ))}
      </ul>
    </div>
  );
}
