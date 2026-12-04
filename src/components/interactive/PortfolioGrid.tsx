"use client";
import { useState } from "react";
import Link from "next/link";
import type { Bi, Ctx } from "@/types";
import { href as lhref, t } from "@/lib/i18n";
import { T } from "../shared/T";
import { EvidenceBadge } from "../shared/EvidenceBadge";
import { SourceLink } from "../shared/SourceLink";

interface Project { id: string; name: string; category: string; valueTHBbn: number | null; soldPct: number | null; maps?: string; pilot?: boolean }

export function PortfolioGrid({ projects, categories, note, pilot, ctx, investor = false }: {
  projects: Project[]; categories: { id: string; en: string; ar: string }[]; note: Bi; pilot: Bi; ctx: Ctx; investor?: boolean;
}) {
  const L = ctx.locale;
  const [cat, setCat] = useState("");
  const list = projects.filter((p) => !cat || p.category === cat);
  const catName = (id: string) => categories.find((c) => c.id === id)?.[L] ?? id;
  return (
    <section>
      {!investor && <p className="mb-5 max-w-4xl text-sm text-graphite/80"><T b={note} ctx={ctx} /></p>}
      <div role="group" aria-label={t(L, "kw.category")} className="mb-5 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!cat} onClick={() => setCat("")} className={`px-4 py-2 text-sm ${!cat ? "bg-forest text-ivory" : "thin-border bg-white"}`}>{t(L, "common.all")}</button>
        {categories.map((c) => (<button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className={`px-4 py-2 text-sm ${cat === c.id ? "bg-forest text-ivory" : "thin-border bg-white"}`}>{c[L]}</button>))}
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.id} className={`thin-border flex flex-col bg-white p-5 ${p.pilot ? "border-warm-gold ring-1 ring-warm-gold" : ""}`}>
            <p className="tracking-eyebrow text-[11px] font-semibold uppercase text-gold-ink">{catName(p.category)}</p>
            <h3 className="font-display mt-1 text-xl text-forest" dir="ltr" style={{ textAlign: "start" }}>{p.name}</h3>
            {!investor && (p.valueTHBbn !== null || p.soldPct !== null) && (
              <dl className="mt-3 grid gap-1 text-sm">
                {p.valueTHBbn !== null && <div className="flex justify-between"><dt className="text-graphite/70">{L === "ar" ? "قيمة المشروع (بحث H1 2026)" : "Project value (H1 2026 research)"}</dt><dd className="num">THB {p.valueTHBbn.toFixed(3)} bn</dd></div>}
                {p.soldPct !== null && (
                  <div>
                    <div className="flex justify-between"><dt className="text-graphite/70">{L === "ar" ? "نسبة المبيعات المعلنة (تاريخية)" : "Reported sold (historical)"}</dt><dd className="num">{p.soldPct}%</dd></div>
                    <div className="mt-1 h-1.5 bg-warm-grey" aria-hidden><div className="h-full bg-warm-gold" style={{ width: `${p.soldPct}%` }} /></div>
                  </div>
                )}
              </dl>
            )}
            {!investor && p.valueTHBbn === null && p.soldPct === null && <p className="mt-3 text-sm text-graphite/70">{t(L, "common.awaiting")}</p>}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {!investor && (p.valueTHBbn !== null || p.soldPct !== null) && <EvidenceBadge status="historical" locale={L} />}
              {p.pilot && <span className="bg-forest px-2 py-0.5 text-[11px] text-gold">{L === "ar" ? "مرجع تجريبي مقترح" : "Proposed pilot reference"}</span>}
            </div>
            <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-sm">
              {p.pilot && <Link href={lhref(L, "investor-experience/properties/the-extro")} className="underline underline-offset-4">{L === "ar" ? "تجربة المستثمر" : "Investor concept"}</Link>}
              {p.maps && <SourceLink href={p.maps} locale={L}>{L === "ar" ? "الخريطة" : "Map"}</SourceLink>}
            </div>
          </li>
        ))}
      </ul>
      {!investor && <p className="mt-6 max-w-4xl border-s-4 border-warm-gold bg-white p-4 text-sm"><T b={pilot} ctx={ctx} /></p>}
    </section>
  );
}
