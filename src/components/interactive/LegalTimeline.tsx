"use client";
import { useState } from "react";
import type { Bi, Ctx } from "@/types";
import { t } from "@/lib/i18n";
import { T } from "../shared/T";

export function LegalTimeline({ steps, ctx }: { steps: { title: Bi; why: Bi }[]; ctx: Ctx }) {
  const L = ctx.locale;
  const [open, setOpen] = useState(0);
  return (
    <ol className="relative grid gap-3 border-s-2 border-warm-gold ps-6">
      {steps.map((s, i) => {
        const on = open === i;
        return (
          <li key={i} className="relative">
            <span aria-hidden className={`num absolute -start-[2.15rem] top-3 flex h-7 w-7 items-center justify-center text-xs font-semibold ${on ? "bg-forest text-gold" : "bg-warm-grey text-forest"}`}>{i + 1}</span>
            <button type="button" aria-expanded={on} aria-controls={`step-${i}`} onClick={() => setOpen(on ? -1 : i)} className={`w-full px-4 py-3 text-start ${on ? "bg-forest text-ivory" : "thin-border bg-white hover:border-warm-gold"}`}>
              <span className="tracking-eyebrow me-2 text-[10px] uppercase text-gold">{t(L, "common.step")} {i + 1}</span>
              <span className="font-medium"><T b={s.title} ctx={{ ...ctx, bilingual: false }} /></span>
            </button>
            {on && <div id={`step-${i}`} className="thin-border border-t-0 bg-white px-4 py-4 text-[15px]"><T b={s.why} ctx={ctx} /></div>}
          </li>
        );
      })}
    </ol>
  );
}
