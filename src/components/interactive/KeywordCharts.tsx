"use client";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { KeywordRow } from "@/lib/data";
import type { Locale } from "@/types";
import { t } from "@/lib/i18n";

const BUCKETS = ["10–100", "100–1K", "1K–10K", "10K–100K"];
const median = (a: number[]) => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

export default function KeywordCharts({ rows, locale, clusterLabel }: { rows: KeywordRow[]; locale: Locale; clusterLabel: (c: string) => string }) {
  const dist = BUCKETS.map((b) => ({ bucket: b, en: rows.filter((r) => r.volume === b && r.language === "en").length, ar: rows.filter((r) => r.volume === b && r.language === "ar").length }));
  const clusters = Array.from(new Set(rows.map((r) => r.cluster)));
  const bids = clusters.map((c) => {
    const rs = rows.filter((r) => r.cluster === c && r.bidLow !== null && r.bidHigh !== null);
    return { cluster: clusterLabel(c), low: +median(rs.map((r) => r.bidLow as number)).toFixed(2), high: +median(rs.map((r) => r.bidHigh as number)).toFixed(2), n: rs.length };
  }).filter((b) => b.n > 0);
  const tick = { fontSize: 12, fill: "#292d30" };
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <figure>
        <figcaption className="mb-3 text-sm font-semibold text-forest">{t(locale, "kw.volumeDist")}</figcaption>
        <div className="h-72 bg-white p-3 thin-border" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dist} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d9d7cf" />
              <XAxis dataKey="bucket" tick={tick} /><YAxis allowDecimals={false} tick={tick} />
              <Tooltip /><Legend />
              <Bar dataKey="en" name={t(locale, "kw.english")} stackId="a" fill="#1d2226" />
              <Bar dataKey="ar" name={t(locale, "kw.arabic")} stackId="a" fill="#a18a68" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </figure>
      <figure>
        <figcaption className="mb-3 text-sm font-semibold text-forest">{t(locale, "kw.bidCompare")}</figcaption>
        <div className="h-72 bg-white p-3 thin-border" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bids} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d9d7cf" />
              <XAxis dataKey="cluster" tick={{ ...tick, fontSize: 10 }} interval={0} /><YAxis tick={tick} />
              <Tooltip /><Legend />
              <Bar dataKey="low" name={t(locale, "kw.low")} fill="#30483b" />
              <Bar dataKey="high" name={t(locale, "kw.high")} fill="#a18a68" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </figure>
    </div>
  );
}
