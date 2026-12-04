"use client";
import { useMemo, useState } from "react";
import type { Ctx } from "@/types";
import { num, t } from "@/lib/i18n";
import { simulate, type SimInputs } from "@/lib/calculations/forecast";
import { T } from "../shared/T";
import type { Bi } from "@/types";

type Preset = Record<string, number>;
const KEYS: { k: keyof SimInputs; label: string; step?: number; money?: boolean }[] = [
  { k: "opps", label: "sim.opps" }, { k: "is_", label: "sim.is", step: 1 }, { k: "ctr", label: "sim.ctr", step: 0.1 }, { k: "cpc", label: "sim.cpc", step: 0.05, money: true },
  { k: "cvr", label: "sim.cvr", step: 0.1 }, { k: "qr", label: "sim.qr", step: 1 }, { k: "sale", label: "sim.sale", step: 0.1 }, { k: "avg", label: "sim.avg", money: true },
  { k: "months", label: "sim.months" }, { k: "budget", label: "sim.budget", money: true }, { k: "consult", label: "sim.consult", money: true }, { k: "creative", label: "sim.creative", money: true }, { k: "other", label: "sim.other", money: true },
];
const toInputs = (p: Preset): SimInputs => ({ opps: p.opps, is_: p.is_, ctr: p.ctr, cpc: p.cpc, cvr: p.cvr, qr: p.qr, sale: p.sale, avg: p.avg, months: p.months, budget: p.budget, consult: p.consult, creative: p.creative, other: p.other });

export function Simulator({ presets, note, ctx }: { presets: Record<string, Preset>; note: Bi; ctx: Ctx }) {
  const L = ctx.locale;
  const T_ = (k: string) => t(L, k);
  const [preset, setPreset] = useState("base");
  const [v, setV] = useState<SimInputs>(toInputs(presets.base));
  const [cur, setCur] = useState("EUR");
  const [fx, setFx] = useState("");
  const out = useMemo(() => simulate(v), [v]);
  const fxN = Number(fx);
  const money = (x: number | null) => (x === null ? T_("sim.na") : `${num(x, L, 2)} ${cur}`);
  const thb = (x: number) => (cur !== "THB" && fxN > 0 ? ` ≈ THB ${num(x * fxN, L, 0)}` : "");
  const apply = (p: string) => { setPreset(p); setV(toInputs(presets[p])); };
  const set = (k: keyof SimInputs) => (e: React.ChangeEvent<HTMLInputElement>) => { setPreset("custom"); setV((s) => ({ ...s, [k]: e.target.value === "" ? 0 : Number(e.target.value) })); };
  const rows: [string, string][] = [
    ["sim.impr", num(out.impressions, L, 0)], ["sim.clicks", num(out.clicks, L, 1) + (out.budgetLimited ? ` (${T_("sim.budgetLimited")})` : "")], ["sim.spend", money(out.spend)],
    ["sim.leads", num(out.leads, L, 2)], ["sim.ql", num(out.qualified, L, 2)], ["sim.cpl", money(out.cpl)], ["sim.cpql", money(out.cpql)],
    ["sim.sales", num(out.sales, L, 3)], ["sim.gross", money(out.gross) + thb(out.gross)], ["sim.total", money(out.programCost) + thb(out.programCost)],
  ];
  return (
    <section aria-label={T_("sim.title")} className="grid gap-6">
      <div role="status" className="border-2 border-dashed border-[#c28a4e] bg-[#fbf2e6] p-4 text-center font-semibold text-[#6b3d17]">{T_("common.illustrative")}</div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold">{T_("sim.presets")}:</span>
        {["conservative", "base", "expansion"].map((p) => (
          <button key={p} type="button" aria-pressed={preset === p} onClick={() => apply(p)} className={`px-4 py-2 text-sm ${preset === p ? "bg-forest text-ivory" : "thin-border bg-white hover:border-warm-gold"}`}>{T_(`sim.${p === "base" ? "base" : p}`)}</button>
        ))}
        <label className="ms-auto flex items-center gap-2 text-sm">{T_("sim.currency")}
          <select value={cur} onChange={(e) => setCur(e.target.value)} className="thin-border bg-white px-2 py-1"><option>EUR</option><option>USD</option><option>THB</option></select>
        </label>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <fieldset className="thin-border grid gap-3 bg-white p-5 sm:grid-cols-2">
          <legend className="px-2 font-display text-xl text-forest">{T_("sim.inputs")}</legend>
          {KEYS.map(({ k, label, step }) => (
            <label key={k} className="block text-xs font-semibold text-forest">{T_(label)}
              <input type="number" inputMode="decimal" min={0} step={step ?? "any"} value={Number.isFinite(v[k]) ? v[k] : 0} onChange={set(k)} className="thin-border mt-1 w-full bg-white px-3 py-2 text-sm font-normal" />
            </label>
          ))}
          {cur !== "THB" && (
            <label className="block text-xs font-semibold text-forest sm:col-span-2">{T_("sim.fx")}
              <input type="number" min={0} step="any" value={fx} placeholder="—" onChange={(e) => setFx(e.target.value)} className="thin-border mt-1 w-full bg-white px-3 py-2 text-sm font-normal" />
            </label>
          )}
        </fieldset>
        <div className="bg-forest p-5 text-ivory md:p-8" aria-live="polite">
          <h3 className="font-display text-xl text-gold">{T_("sim.outputs")}</h3>
          <dl className="mt-4 grid gap-0">
            {rows.map(([k, val]) => (
              <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-white/10 py-2.5">
                <dt className="text-sm text-ivory/80">{T_(k)}</dt>
                <dd className="num font-display text-lg text-ivory">{val}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-center text-xs text-soft-gold">{T_("common.illustrative")}</p>
        </div>
      </div>
      <div className="thin-border bg-white p-5 text-sm">
        <h4 className="mb-2 font-semibold text-forest">{T_("sim.formulas")}</h4>
        <ul className="num grid gap-1 font-mono text-[13px]" dir="ltr">
          <li>Impressions = Opportunities × Months × Impression Share</li>
          <li>Potential Clicks = Impressions × CTR</li>
          <li>Budget-limited Clicks = Media Budget ÷ CPC (when CPC &gt; 0)</li>
          <li>Clicks = min(Potential, Budget-limited) · Ad Spend = Clicks × CPC</li>
          <li>Leads = Clicks × CVR · Qualified = Leads × Qualification Rate</li>
          <li>Expected Sales = Qualified × Lead-to-Sale Rate · Gross Sales Value = Sales × Avg Value</li>
          <li>CPL = Spend ÷ Leads · CPQL = Spend ÷ Qualified (if &gt; 0)</li>
        </ul>
        <p className="mt-3 text-graphite/80">{T_("sim.notes")}</p>
        <p className="mt-2 text-graphite/80"><T b={note} ctx={ctx} /></p>
      </div>
    </section>
  );
}
