"use client";
import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Locale } from "@/types";
import { t } from "@/lib/i18n";

interface Annual { year: number; group: number; residential: number }
interface Other { id: string; period: string; value: string; metric: string }

export function FinancialCharts({ annual, other, locale }: { annual: Annual[]; other: Other[]; locale: Locale }) {
  const T = (k: string) => t(locale, k);
  const yoy = (k: "group" | "residential", i: number) => (i === 0 ? null : ((annual[i][k] - annual[i - 1][k]) / annual[i - 1][k]) * 100);
  const data = annual.map((a) => ({ ...a, year: String(a.year) }));
  const tick = { fontSize: 12, fill: "#292d30" };
  const chart = (key: "group" | "residential", title: string, color: string) => (
    <figure>
      <figcaption className="mb-3 text-sm font-semibold text-forest">{title}</figcaption>
      <div className="h-72 thin-border bg-white p-3" dir="ltr" role="img" aria-label={title}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 8, left: -8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d9d7cf" vertical={false} />
            <XAxis dataKey="year" tick={tick} /><YAxis tick={tick} domain={[0, "auto"]} />
            <Tooltip formatter={(v) => [`THB ${v} bn`, ""]} />
            <Bar dataKey={key} fill={color}><LabelList dataKey={key} position="top" fontSize={12} /></Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
  return (
    <div className="grid gap-8">
      <div className="grid gap-8 lg:grid-cols-2">{chart("group", T("fin.group"), "#14231f")}{chart("residential", T("fin.residential"), "#b89b64")}</div>
      <div>
        <h3 className="mb-3 font-display text-2xl text-forest">{T("fin.tableTitle")}</h3>
        <div className="table-wrap thin-border bg-white" role="region" tabIndex={0} aria-label={T("fin.tableTitle")}>
          <table className="w-full min-w-[34rem] text-[15px]">
            <thead className="bg-forest text-ivory"><tr><th className="px-4 py-3 text-start">{T("fin.year")}</th><th className="px-4 py-3 text-start">{T("fin.group")}</th><th className="px-4 py-3 text-start">{T("fin.yoy")}</th><th className="px-4 py-3 text-start">{T("fin.residential")}</th><th className="px-4 py-3 text-start">{T("fin.yoy")}</th><th className="px-4 py-3 text-start">{T("fin.share")}</th></tr></thead>
            <tbody>
              {annual.map((a, i) => (
                <tr key={a.year} className="border-t border-warm-grey">
                  <th scope="row" className="px-4 py-2 text-start"><span className="num">{a.year}</span></th>
                  <td className="px-4 py-2"><span className="num">{a.group.toFixed(3)}</span></td>
                  <td className="px-4 py-2"><span className="num">{yoy("group", i) === null ? "—" : `${(yoy("group", i) as number).toFixed(1)}%`}</span></td>
                  <td className="px-4 py-2"><span className="num">{a.residential.toFixed(3)}</span></td>
                  <td className="px-4 py-2"><span className="num">{yoy("residential", i) === null ? "—" : `${(yoy("residential", i) as number).toFixed(1)}%`}</span></td>
                  <td className="px-4 py-2"><span className="num">{((a.residential / a.group) * 100).toFixed(1)}%</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div>
        <h3 className="mb-3 font-display text-2xl text-forest">{T("fin.other")}</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {other.map((o) => (
            <div key={o.id} className="thin-border bg-white p-4">
              <p className="text-xs font-semibold text-gold-ink">{o.period}</p>
              <p className="font-display mt-1 text-xl text-forest"><span className="num">{o.value}</span></p>
              <p className="mt-1 text-sm">{T(`fin.${o.id}`)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
