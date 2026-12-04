"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Bi, Ctx } from "@/types";
import { href as lhref, t } from "@/lib/i18n";
import { T } from "../shared/T";

export interface Stage { id: string; title: Bi; purpose: Bi; href: string }

/** Interactive stage list. `chain` renders the compact ecosystem diagram variant. */
export function Funnel({ stages, ctx, chain = false, heading }: { stages: Stage[]; ctx: Ctx; chain?: boolean; heading?: string }) {
  const L = ctx.locale;
  const [i, setI] = useState(0);
  const s = stages[i];
  return (
    <section aria-label={heading ?? t(L, "funnel.title")}>
      {heading && <h3 className="font-display mb-5 text-2xl text-forest md:text-3xl">{heading}</h3>}
      <ol className={chain ? "flex flex-wrap items-stretch gap-y-2" : "grid gap-2"}>
        {stages.map((st, idx) => {
          const active = idx === i;
          return (
            <li key={st.id} className={chain ? "flex items-center" : ""} style={!chain ? { marginInlineStart: `${Math.min(idx, 5) * 0.75}rem`, marginInlineEnd: `${Math.min(idx, 5) * 0.75}rem` } : undefined}>
              <button type="button" onClick={() => setI(idx)} aria-expanded={active} aria-controls={`stage-${st.id}`}
                className={`flex w-full items-center gap-3 px-4 py-3 text-start text-sm transition ${active ? "bg-forest text-ivory" : "thin-border bg-white hover:border-warm-gold"}`}>
                <span className={`num font-display text-lg ${active ? "text-gold" : "text-gold-ink"}`}>{String(idx + 1).padStart(2, "0")}</span>
                <span className="font-medium"><T b={st.title} ctx={{ ...ctx, bilingual: false }} /></span>
              </button>
              {chain && idx < stages.length - 1 && <ArrowRight size={16} aria-hidden className="mx-1 shrink-0 text-gold-ink rtl:rotate-180" />}
            </li>
          );
        })}
      </ol>
      <div id={`stage-${s.id}`} role="region" aria-live="polite" className="mt-5 border-s-4 border-gold bg-white p-6">
        <p className="tracking-eyebrow text-[11px] font-semibold uppercase text-gold-ink">{t(L, "funnel.stage")} {i + 1} · {t(L, "funnel.purpose")}</p>
        <h4 className="font-display mt-1 text-2xl text-forest"><T b={s.title} ctx={ctx} /></h4>
        <p className="mt-2 max-w-3xl"><T b={s.purpose} ctx={ctx} /></p>
        <Link href={lhref(L, s.href)} className="mt-4 inline-flex items-center gap-1.5 text-sm text-gold-ink underline underline-offset-4">{t(L, "funnel.strategy")} <ArrowRight size={14} aria-hidden className="rtl:rotate-180" /></Link>
      </div>
    </section>
  );
}
