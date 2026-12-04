"use client";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import type { KeywordRow } from "@/lib/data";
import type { Locale } from "@/types";
import { t } from "@/lib/i18n";

const KeywordCharts = dynamic(() => import("./KeywordCharts"), { ssr: false, loading: () => <div className="h-72 animate-pulse bg-warm-grey/40" /> });

const CLUSTER: Record<string, { en: string; ar: string }> = {
  direct: { en: "Direct property demand", ar: "الطلب العقاري المباشر" },
  luxury: { en: "Luxury property", ar: "العقارات الفاخرة" },
  investment: { en: "Investment intent", ar: "نية الاستثمار" },
  legal: { en: "Legal & ownership", ar: "التملك والجوانب النظامية" },
  "arabic-ww": { en: "Arabic (worldwide)", ar: "العربية (عالمياً)" },
  brand: { en: "Brand & projects", ar: "العلامات والمشاريع" },
  "gcc-intl": { en: "International property (GCC)", ar: "العقار الدولي (الخليج)" },
  "gcc-thai": { en: "Thailand-related (GCC)", ar: "المرتبط بتايلاند (الخليج)" },
  "gcc-arabic": { en: "Arabic (GCC)", ar: "العربية (الخليج)" },
};
const INTENT: Record<string, { en: string; ar: string }> = {
  transactional: { en: "Transactional", ar: "شراء مباشر" }, luxury: { en: "Luxury", ar: "فخامة" }, investment: { en: "Investment", ar: "استثمار" },
  "legal-ownership": { en: "Legal / ownership", ar: "نظامي / تملك" }, brand: { en: "Brand", ar: "علامة تجارية" }, research: { en: "Research", ar: "بحث ومعلومات" }, lifestyle: { en: "Lifestyle", ar: "أسلوب حياة" },
};
const CATEGORY: Record<string, { en: string; ar: string }> = {
  condominium: { en: "Condominium", ar: "شقق" }, "house-villa": { en: "House / villa", ar: "منزل / فيلا" }, general: { en: "General", ar: "عام" }, brand: { en: "Brand", ar: "علامة" },
};
const COMP: Record<string, { en: string; ar: string }> = { Low: { en: "Low", ar: "منخفضة" }, Medium: { en: "Medium", ar: "متوسطة" }, High: { en: "High", ar: "مرتفعة" } };
const VOLS = ["10–100", "100–1K", "1K–10K", "10K–100K"];
const PAGE = 15;

type SortKey = "keyword" | "volumeMax" | "bidHigh" | "bidLow";

export function KeywordExplorer({ rows, scope, locale }: { rows: KeywordRow[]; scope: "ww" | "gcc" | "all"; locale: Locale }) {
  const base = useMemo(() => (scope === "all" ? rows : rows.filter((r) => r.scope === scope)), [rows, scope]);
  const [q, setQ] = useState("");
  const [lang, setLang] = useState("");
  const [cluster, setCluster] = useState("");
  const [intent, setIntent] = useState("");
  const [vol, setVol] = useState("");
  const [comp, setComp] = useState("");
  const [bid, setBid] = useState("");
  const [brand, setBrand] = useState("");
  const [cat, setCat] = useState("");
  const [sort, setSort] = useState<SortKey>("volumeMax");
  const [dir, setDir] = useState<1 | -1>(-1);
  const [page, setPage] = useState(1);
  const [view, setView] = useState<"table" | "charts">("table");
  const T = (k: string) => t(locale, k);
  const lab = (m: Record<string, { en: string; ar: string }>, k: string) => (m[k] ? m[k][locale] : k);

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    const out = base.filter((r) =>
      (!ql || r.keyword.toLowerCase().includes(ql)) && (!lang || r.language === lang) && (!cluster || r.cluster === cluster) && (!intent || r.intent === intent) &&
      (!vol || r.volume === vol) && (!comp || (comp === "none" ? r.competition === null : r.competition === comp)) &&
      (!brand || (brand === "brand" ? r.brand : !r.brand)) && (!cat || r.category === cat) &&
      (!bid || (bid === "none" ? r.bidHigh === null : bid === "lt1" ? r.bidHigh !== null && r.bidHigh < 1 : bid === "1to5" ? r.bidHigh !== null && r.bidHigh >= 1 && r.bidHigh <= 5 : r.bidHigh !== null && r.bidHigh > 5)),
    );
    out.sort((a, b) => {
      const av = a[sort] ?? (sort === "keyword" ? "" : -1);
      const bv = b[sort] ?? (sort === "keyword" ? "" : -1);
      return (av < bv ? -1 : av > bv ? 1 : 0) * dir;
    });
    return out;
  }, [base, q, lang, cluster, intent, vol, comp, bid, brand, cat, sort, dir]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const cur = Math.min(page, pages);
  const slice = filtered.slice((cur - 1) * PAGE, cur * PAGE);
  const clusters = Array.from(new Set(base.map((r) => r.cluster)));
  const reset = () => { setQ(""); setLang(""); setCluster(""); setIntent(""); setVol(""); setComp(""); setBid(""); setBrand(""); setCat(""); setPage(1); };
  const sel = "thin-border bg-white px-3 py-2 text-sm w-full";
  const F = ({ label, children }: { label: string; children: React.ReactNode }) => (<label className="block text-xs font-semibold text-forest">{label}<div className="mt-1 font-normal">{children}</div></label>);
  const th = (key: SortKey, label: string) => (
    <th scope="col" aria-sort={sort === key ? (dir === 1 ? "ascending" : "descending") : "none"} className="px-3 py-3 text-start text-sm font-semibold">
      <button type="button" onClick={() => { if (sort === key) setDir((d) => (d === 1 ? -1 : 1)); else { setSort(key); setDir(key === "keyword" ? 1 : -1); } setPage(1); }} className="inline-flex items-center gap-1 hover:text-gold">
        {label}<span aria-hidden>{sort === key ? (dir === 1 ? "▲" : "▼") : "↕"}</span>
      </button>
    </th>
  );
  const change = <V,>(set: (v: V) => void) => (e: { target: { value: string } }) => { set(e.target.value as V); setPage(1); };

  return (
    <section aria-label={T("kw.title")} className="grid gap-5">
      <h2 className="font-display text-3xl text-forest md:text-4xl">{T("kw.title")}</h2>
      <p className="thin-border border-s-4 border-s-warm-gold bg-white p-4 text-sm">{T("kw.warning")}</p>
      <div className="thin-border grid gap-4 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-4">
          <F label={T("kw.search")}><input type="search" value={q} onChange={change(setQ)} placeholder="…" className={sel} dir="auto" /></F>
        </div>
        <F label={T("kw.language")}><select className={sel} value={lang} onChange={change(setLang)}><option value="">{T("common.all")}</option><option value="en">{T("kw.english")}</option><option value="ar">{T("kw.arabic")}</option></select></F>
        <F label={T("kw.cluster")}><select className={sel} value={cluster} onChange={change(setCluster)}><option value="">{T("kw.clusterAll")}</option>{clusters.map((c) => <option key={c} value={c}>{lab(CLUSTER, c)}</option>)}</select></F>
        <F label={T("kw.intent")}><select className={sel} value={intent} onChange={change(setIntent)}><option value="">{T("kw.intentAll")}</option>{Object.keys(INTENT).map((c) => <option key={c} value={c}>{lab(INTENT, c)}</option>)}</select></F>
        <F label={T("kw.volume")}><select className={sel} value={vol} onChange={change(setVol)}><option value="">{T("kw.volAll")}</option>{VOLS.map((v) => <option key={v} value={v}>{v}</option>)}</select></F>
        <F label={T("kw.competition")}><select className={sel} value={comp} onChange={change(setComp)}><option value="">{T("kw.compAll")}</option>{Object.keys(COMP).map((c) => <option key={c} value={c}>{lab(COMP, c)}</option>)}<option value="none">{T("kw.noComp")}</option></select></F>
        <F label={T("kw.bid")}><select className={sel} value={bid} onChange={change(setBid)}><option value="">{T("common.all")}</option><option value="lt1">&lt; 1</option><option value="1to5">1 – 5</option><option value="gt5">&gt; 5</option><option value="none">{T("kw.noBid")}</option></select></F>
        <F label={T("kw.brand")}><select className={sel} value={brand} onChange={change(setBrand)}><option value="">{T("common.all")}</option><option value="brand">{T("kw.brandOnly")}</option><option value="non">{T("kw.nonBrand")}</option></select></F>
        <F label={T("kw.category")}><select className={sel} value={cat} onChange={change(setCat)}><option value="">{T("kw.categoryAll")}</option>{Object.keys(CATEGORY).map((c) => <option key={c} value={c}>{lab(CATEGORY, c)}</option>)}</select></F>
        <div className="flex items-end gap-2 lg:col-span-3">
          <button type="button" onClick={reset} className="thin-border px-4 py-2 text-sm hover:border-warm-gold">{T("common.reset")}</button>
          <div role="tablist" className="ms-auto flex">
            {(["table", "charts"] as const).map((v) => (<button key={v} role="tab" aria-selected={view === v} type="button" onClick={() => setView(v)} className={`px-4 py-2 text-sm ${view === v ? "bg-forest text-ivory" : "thin-border bg-white"}`}>{T(`kw.${v}`)}</button>))}
          </div>
        </div>
      </div>
      <p className="text-sm" aria-live="polite"><strong className="num">{filtered.length}</strong> {T("kw.rowsShown")}</p>

      {view === "charts" ? (
        filtered.length ? <KeywordCharts rows={filtered} locale={locale} clusterLabel={(c) => lab(CLUSTER, c)} /> : <p>{T("common.noData")}</p>
      ) : (
        <>
          <div className="table-wrap thin-border bg-white" role="region" tabIndex={0} aria-label={T("kw.title")}>
            <table className="w-full min-w-[46rem] text-[14px]">
              <caption className="sr-only">{T("kw.title")}</caption>
              <thead className="bg-forest text-ivory"><tr>
                {th("keyword", T("kw.keyword"))}
                <th scope="col" className="px-3 py-3 text-start text-sm font-semibold">{T("kw.cluster")}</th>
                {th("volumeMax", T("kw.volume"))}
                <th scope="col" className="px-3 py-3 text-start text-sm font-semibold">{T("kw.competition")}</th>
                {th("bidLow", T("kw.low"))}{th("bidHigh", T("kw.high"))}
                <th scope="col" className="px-3 py-3 text-start text-sm font-semibold">{T("kw.yoy")}</th>
              </tr></thead>
              <tbody>
                {slice.length === 0 && <tr><td colSpan={7} className="px-3 py-6 text-center">{T("common.noData")}</td></tr>}
                {slice.map((r) => (
                  <tr key={r.id} className="border-t border-warm-grey align-top">
                    <th scope="row" className="px-3 py-2 text-start font-medium" lang={r.language} dir={r.language === "ar" ? "rtl" : "ltr"}>{r.keyword}{r.brandType && <span className="ms-2 text-[11px] font-normal text-gold-ink">({r.brandType})</span>}</th>
                    <td className="px-3 py-2 text-graphite/80">{lab(CLUSTER, r.cluster)}</td>
                    <td className="px-3 py-2"><span className="num">{r.volume}</span></td>
                    <td className="px-3 py-2">{r.competition ? lab(COMP, r.competition) : T("kw.noComp")}</td>
                    <td className="px-3 py-2"><span className="num">{r.bidLow === null ? "—" : r.bidLow.toFixed(2)}</span></td>
                    <td className="px-3 py-2"><span className="num">{r.bidHigh === null ? "—" : r.bidHigh.toFixed(2)}</span></td>
                    <td className="px-3 py-2"><span className="num">{r.yoy === null ? "—" : `${r.yoy > 0 ? "+" : ""}${r.yoy}%`}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-graphite/60 md:hidden">{t(locale, "table.scrollHint")}</p>
          <nav aria-label="Pagination" className="flex items-center justify-between gap-3 text-sm">
            <button type="button" disabled={cur <= 1} onClick={() => setPage(cur - 1)} className="thin-border bg-white px-4 py-2 disabled:opacity-40">{T("common.previous")}</button>
            <span>{T("common.page")} <span className="num">{cur}</span> {T("common.of")} <span className="num">{pages}</span></span>
            <button type="button" disabled={cur >= pages} onClick={() => setPage(cur + 1)} className="thin-border bg-white px-4 py-2 disabled:opacity-40">{T("common.next")}</button>
          </nav>
        </>
      )}
      <p className="text-xs text-graphite/70">{T("common.source")}: Google Keyword Planner (EUR; {base[0]?.date}) — {base[0]?.geo}.</p>
    </section>
  );
}
