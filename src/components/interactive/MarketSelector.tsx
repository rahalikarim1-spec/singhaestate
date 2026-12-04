"use client";
import { useState } from "react";
import Link from "next/link";
import type { Bi, Ctx } from "@/types";
import { href as lhref, t } from "@/lib/i18n";
import { T } from "../shared/T";
import { EvidenceBadge } from "../shared/EvidenceBadge";
import { SourceLink } from "../shared/SourceLink";

interface Market { id: string; name: Bi; iso: string; metaLibrary?: string; caveat?: Bi }

export function MarketSelector({ markets, fields, institutions, ctx }: { markets: Market[]; fields: Bi[]; institutions: { label: string; href: string }[]; ctx: Ctx }) {
  const L = ctx.locale;
  const [id, setId] = useState(markets[0].id);
  const m = markets.find((x) => x.id === id) as Market;
  return (
    <section aria-label={t(L, "market.title")} className="thin-border bg-white p-5 md:p-8">
      <h3 className="font-display text-2xl text-forest md:text-3xl">{t(L, "market.title")}</h3>
      <div role="tablist" aria-label={t(L, "market.select")} className="mt-5 flex flex-wrap gap-2">
        {markets.map((x) => (
          <button key={x.id} role="tab" type="button" aria-selected={x.id === id} onClick={() => setId(x.id)} className={`px-4 py-2 text-sm ${x.id === id ? "bg-forest text-ivory" : "thin-border bg-white hover:border-warm-gold"}`}>
            <span className="tracking-eyebrow me-2 text-[10px] text-gold">{x.iso}</span>{x.name[L]}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-6 grid gap-6 lg:grid-cols-[1fr_20rem]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h4 className="font-display text-3xl text-forest"><T b={m.name} ctx={ctx} /></h4>
            <EvidenceBadge status="hypothesis" locale={L} />
          </div>
          <p className="mt-2 text-sm">{t(L, "market.validation")}: <strong>{t(L, "market.notValidated")}</strong></p>
          {m.caveat && <p className="mt-3 border-s-4 border-warm-gold bg-ivory p-3 text-sm"><T b={m.caveat} ctx={ctx} /></p>}
          <h5 className="tracking-eyebrow mb-2 mt-6 text-[11px] font-semibold uppercase text-gold-ink">{t(L, "market.fields")}</h5>
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.en} className="border-t border-warm-grey py-2">
                <dt className="text-sm font-semibold"><T b={f} ctx={{ ...ctx, bilingual: false }} /></dt>
                <dd className="text-sm text-graphite/70">{t(L, "market.none")}</dd>
              </div>
            ))}
          </dl>
        </div>
        <aside className="bg-ivory p-4 text-sm">
          <p className="font-semibold">{t(L, "market.evidence")}</p>
          <p className="mt-1 text-graphite/80">{t(L, "common.awaiting")}</p>
          {m.metaLibrary && <p className="mt-4"><SourceLink href={m.metaLibrary} locale={L}>Meta Ads Library · {m.iso}</SourceLink></p>}
          <p className="mt-4 text-xs font-semibold">{t(L, "common.source")}</p>
          <ul className="mt-1 space-y-1 text-xs">{institutions.map((i) => <li key={i.href}><SourceLink href={i.href} locale={L}>{i.label}</SourceLink></li>)}</ul>
          <Link href={lhref(L, "intelligence/gcc-market")} className="mt-4 inline-block text-xs underline underline-offset-4">{t(L, "common.viewAnalysis")}</Link>
        </aside>
      </div>
    </section>
  );
}
