"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import type { Ctx, EvidenceStatus } from "@/types";
import { href as lhref, t } from "@/lib/i18n";
import { EvidenceBadge } from "../shared/EvidenceBadge";
import { SourceLink } from "../shared/SourceLink";

export interface EvRec {
  id: string; title: string; category: string; sourceName: string; sourceUrl: string | null; obs: string | null; pub: string | null; period: string; geo: string;
  files: { name: string; present: boolean }[]; desc: string; status: EvidenceStatus; findings: string[]; routes: { slug: string; title: string }[]; limits: string;
}

export function EvidenceLibrary({ records, ctx }: { records: EvRec[]; ctx: Ctx }) {
  const L = ctx.locale;
  const T = (k: string) => t(L, k);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [st, setSt] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const dlg = useRef<HTMLDialogElement>(null);
  const cats = Array.from(new Set(records.map((r) => r.category)));
  const list = useMemo(() => records.filter((r) => (!cat || r.category === cat) && (!st || r.status === st) && (!q || `${r.id} ${r.title} ${r.desc} ${r.sourceName}`.toLowerCase().includes(q.toLowerCase()))), [records, q, cat, st]);
  const current = records.find((r) => r.id === openId);

  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (h && records.some((r) => r.id === h)) { setExpanded((e) => ({ ...e, [h]: true })); setTimeout(() => document.getElementById(h)?.scrollIntoView({ block: "center" }), 50); }
  }, [records]);
  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (openId && !d.open) d.showModal();
    if (!openId && d.open) d.close();
  }, [openId]);

  const sel = "thin-border bg-white px-3 py-2 text-sm w-full";
  return (
    <section aria-label={T("evidenceLib.title")}>
      <div className="thin-border mb-6 grid gap-4 bg-white p-4 md:grid-cols-3">
        <label className="text-xs font-semibold text-forest">{T("common.search")}<input type="search" value={q} onChange={(e) => setQ(e.target.value)} className={`${sel} mt-1 font-normal`} dir="auto" /></label>
        <label className="text-xs font-semibold text-forest">{T("evidenceLib.category")}<select value={cat} onChange={(e) => setCat(e.target.value)} className={`${sel} mt-1 font-normal`}><option value="">{T("common.all")}</option>{cats.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="text-xs font-semibold text-forest">{T("evidenceLib.status")}<select value={st} onChange={(e) => setSt(e.target.value)} className={`${sel} mt-1 font-normal`}><option value="">{T("common.all")}</option>{(["verified-official", "user-observation", "third-party", "hypothesis", "pending", "historical", "illustrative"] as const).map((s) => <option key={s} value={s}>{T(`status.${s}`)}</option>)}</select></label>
      </div>
      <p className="mb-4 text-sm" aria-live="polite"><strong className="num">{list.length}</strong> {T("evidenceLib.count")}</p>
      <ul className="grid gap-4">
        {list.map((r) => (
          <li key={r.id} id={r.id} className="thin-border bg-white p-5 scroll-mt-24">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="tracking-eyebrow text-[11px] font-semibold uppercase text-gold-ink">{r.id} · {r.category}</p>
                <h3 className="font-display mt-1 text-xl text-forest">{r.title}</h3>
              </div>
              <EvidenceBadge status={r.status} locale={L} />
            </div>
            <p className="mt-2 text-[15px]">{r.desc}</p>
            <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              <div><dt className="inline font-semibold">{T("common.source")}: </dt><dd className="inline">{r.sourceUrl ? <SourceLink href={r.sourceUrl} locale={L}>{r.sourceName}</SourceLink> : r.sourceName}</dd></div>
              <div><dt className="inline font-semibold">{T("evidenceLib.obsDate")}: </dt><dd className="inline num">{r.obs ?? "—"}</dd></div>
              <div><dt className="inline font-semibold">{T("evidenceLib.period")}: </dt><dd className="inline">{r.period}</dd></div>
              <div><dt className="inline font-semibold">{T("evidenceLib.geo")}: </dt><dd className="inline">{r.geo}</dd></div>
            </dl>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {r.files.length === 0 ? <span className="text-xs text-graphite/60">{T("evidenceLib.file")}: —</span> : r.files.map((f) => (
                f.present ? (
                  <button key={f.name} type="button" onClick={() => setOpenId(r.id)} className="bg-forest px-3 py-1.5 text-xs text-ivory">{T("evidenceLib.viewer")}: {f.name}</button>
                ) : (
                  <span key={f.name} className="border border-dashed border-warm-grey px-3 py-1.5 text-xs text-graphite/70" dir="ltr">{f.name} — {T("evidenceLib.fileMissing")}</span>
                )
              ))}
              <button type="button" aria-expanded={!!expanded[r.id]} onClick={() => setExpanded((e) => ({ ...e, [r.id]: !e[r.id] }))} className="ms-auto text-sm underline underline-offset-4">{expanded[r.id] ? T("common.collapse") : T("evidenceLib.details")}</button>
            </div>
            {expanded[r.id] && (
              <div className="rule mt-4 grid gap-3 pt-4 text-sm">
                <p><strong>{T("evidenceLib.limitations")}:</strong> {r.limits}</p>
                {r.findings.length > 0 && <p><strong>{T("evidenceLib.findings")}:</strong> {r.findings.map((f) => <Link key={f} href={`${lhref(L, "intelligence")}#${f}`} className="me-3 underline underline-offset-4">{f}</Link>)}</p>}
                {r.routes.length > 0 && <p><strong>{T("evidenceLib.routes")}:</strong> {r.routes.map((x) => <Link key={x.slug} href={lhref(L, x.slug)} className="me-3 underline underline-offset-4">{x.title}</Link>)}</p>}
              </div>
            )}
          </li>
        ))}
      </ul>
      <dialog ref={dlg} onClose={() => setOpenId(null)} aria-label={T("evidenceLib.viewer")} className="m-auto w-[min(60rem,95vw)] max-h-[90dvh] bg-white p-0 backdrop:bg-black/70">
        {current && (
          <div className="p-4 md:p-6">
            <div className="mb-3 flex items-center justify-between gap-3"><h3 className="font-display text-xl">{current.title}</h3><button type="button" onClick={() => setOpenId(null)} className="inline-flex items-center gap-1 border px-3 py-1.5 text-sm"><X size={14} aria-hidden /> {T("evidenceLib.close")}</button></div>
            {current.files.filter((f) => f.present).map((f) => (
              /\.(png|jpe?g|webp)$/i.test(f.name)
                // eslint-disable-next-line @next/next/no-img-element
                ? <img key={f.name} src={`/api/protected-assets/${encodeURIComponent(f.name)}`} alt={`${current.title} — ${f.name}`} className="mb-3 max-h-[70dvh] w-full object-contain" />
                : <a key={f.name} href={`/api/protected-assets/${encodeURIComponent(f.name)}`} target="_blank" rel="noopener" className="mb-3 block underline">{f.name}</a>
            ))}
          </div>
        )}
      </dialog>
    </section>
  );
}
