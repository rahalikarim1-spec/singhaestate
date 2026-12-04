"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Maximize2, Printer, X } from "lucide-react";
import type { Bi, Ctx } from "@/types";
import { href as lhref, t } from "@/lib/i18n";
import { T } from "../shared/T";

export interface SlideData { id: string; title: Bi; message: Bi; evidence: string; points: Bi[] }

export function PresentationMode({ slides, ctx }: { slides: SlideData[]; ctx: Ctx }) {
  const L = ctx.locale;
  const router = useRouter();
  const sp = useSearchParams();
  const start = Math.min(Math.max(Number(sp.get("slide") ?? 1), 1), slides.length) - 1;
  const [i, setI] = useState(start);
  const go = useCallback((n: number) => setI((c) => Math.min(Math.max(n, 0), slides.length - 1)), [slides.length]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const rtl = L === "ar";
      if (e.key === "ArrowRight") go(i + (rtl ? -1 : 1));
      else if (e.key === "ArrowLeft") go(i + (rtl ? 1 : -1));
      else if (e.key === "PageDown" || e.key === " ") { e.preventDefault(); go(i + 1); }
      else if (e.key === "PageUp") go(i - 1);
      else if (e.key.toLowerCase() === "f") { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); }
      else if (e.key === "Escape" && !document.fullscreenElement) router.push(lhref(L, ""));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go, L, router]);
  const s = slides[i];
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-forest text-ivory print:static print:block print:bg-white print:text-black">
      <div className="no-print flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-sm">
        <Link href={lhref(L, "")} className="inline-flex items-center gap-1.5 text-gold"><X size={16} aria-hidden /> {t(L, "present.exit")}</Link>
        <label className="flex items-center gap-2"><span className="sr-only">{t(L, "present.sections")}</span>
          <select value={i} onChange={(e) => go(Number(e.target.value))} className="max-w-[40vw] border border-white/25 bg-deep px-2 py-1">
            {slides.map((sl, n) => <option key={sl.id} value={n}>{n + 1}. {sl.title[L]}</option>)}
          </select>
        </label>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => document.documentElement.requestFullscreen?.()} className="inline-flex items-center gap-1.5 border border-white/25 px-3 py-1"><Maximize2 size={14} aria-hidden /> <span className="hidden sm:inline">{t(L, "present.fullscreen")}</span></button>
          <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 border border-white/25 px-3 py-1"><Printer size={14} aria-hidden /> <span className="hidden sm:inline">{t(L, "present.print")}</span></button>
        </div>
      </div>
      <div className="h-1 bg-white/10 no-print" role="progressbar" aria-valuemin={1} aria-valuemax={slides.length} aria-valuenow={i + 1}><div className="h-full bg-gold transition-all" style={{ width: `${((i + 1) / slides.length) * 100}%` }} /></div>
      <div className="flex-1 overflow-y-auto print:hidden">
        <article className="mx-auto flex min-h-full max-w-5xl flex-col justify-center px-6 py-10 md:px-12" aria-live="polite" aria-label={`${t(L, "present.slide")} ${i + 1}`}>
          <p className="tracking-eyebrow text-xs uppercase text-gold">{t(L, "present.slide")} <span className="num">{i + 1}/{slides.length}</span></p>
          <h1 className="font-display mt-3 text-4xl md:text-6xl"><T b={s.title} ctx={ctx} as="span" /></h1>
          <p className="font-display mt-8 max-w-4xl text-2xl text-soft-gold md:text-3xl"><T b={s.message} ctx={ctx} /></p>
          <ul className="mt-8 grid gap-2 text-lg text-ivory/85">{s.points.map((p, n) => <li key={n} className="flex gap-3"><span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 bg-gold" /><span><T b={p} ctx={ctx} /></span></li>)}</ul>
          <div className="mt-10"><Link href={`${lhref(L, s.evidence)}?from=present&slide=${i + 1}`} className="inline-flex items-center gap-2 border border-gold px-5 py-3 text-gold hover:bg-gold hover:text-forest">{t(L, "present.evidence")} →</Link></div>
        </article>
      </div>
      {/* Print: all slides */}
      <div className="hidden print:block">
        {slides.map((sl, n) => (
          <section key={sl.id} className="slide print-break px-10 py-12">
            <p className="text-xs uppercase">{n + 1}/{slides.length}</p>
            <h2 className="font-display text-4xl">{sl.title[L]}</h2>
            <p className="mt-4 text-xl">{sl.message[L]}</p>
            <ul className="mt-4 list-disc ps-6">{sl.points.map((p, k) => <li key={k}>{p[L]}</li>)}</ul>
          </section>
        ))}
      </div>
      <div className="no-print flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3">
        <button type="button" onClick={() => go(i - 1)} disabled={i === 0} className="inline-flex items-center gap-1.5 border border-white/25 px-4 py-2 disabled:opacity-30"><ChevronLeft size={16} aria-hidden className="rtl:rotate-180" /> {t(L, "common.previous")}</button>
        <p className="hidden text-xs text-ivory/60 md:block">{t(L, "present.hint")}</p>
        <button type="button" onClick={() => go(i + 1)} disabled={i === slides.length - 1} className="inline-flex items-center gap-1.5 border border-gold bg-gold px-4 py-2 text-forest disabled:opacity-30">{t(L, "common.next")} <ChevronRight size={16} aria-hidden className="rtl:rotate-180" /></button>
      </div>
    </div>
  );
}
