"use client";
import { useState } from "react";
import type { Locale } from "@/types";
import { t } from "@/lib/i18n";

export function QuotaIllustration({ locale }: { locale: Locale }) {
  const T = (k: string) => t(locale, k);
  const [mode, setMode] = useState<"building" | "unit">("building");
  const [sel, setSel] = useState(12);
  const eligible = (i: number) => i < 49;
  return (
    <section aria-label={T("quota.title")} className="thin-border bg-white p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-display text-2xl text-forest md:text-3xl">{T("quota.title")}</h3>
        <div role="tablist" aria-label={T("quota.title")} className="flex">
          {(["building", "unit"] as const).map((m) => (
            <button key={m} role="tab" type="button" aria-selected={mode === m} onClick={() => setMode(m)} className={`px-4 py-2 text-sm ${mode === m ? "bg-forest text-ivory" : "thin-border bg-white"}`}>{T(`quota.${m}`)}</button>
          ))}
        </div>
      </div>
      <div className="mt-6 grid items-center gap-8 md:grid-cols-[minmax(0,26rem)_1fr]">
        <div>
          <div role="group" aria-label={T("quota.select")} className="grid grid-cols-10 gap-1" dir="ltr">
            {Array.from({ length: 100 }).map((_, i) => {
              const isSel = i === sel;
              const bg = mode === "unit" ? (isSel ? "bg-gold ring-2 ring-forest" : "bg-warm-grey") : eligible(i) ? "bg-gold" : "bg-warm-grey";
              return (
                <button key={i} type="button" onClick={() => setSel(i)} aria-pressed={isSel} aria-label={`${T("quota.select")} ${i + 1}`}
                  className={`aspect-square transition-colors ${bg} ${mode === "building" && isSel ? "ring-2 ring-forest" : ""}`} />
              );
            })}
          </div>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs">
            <span className="inline-flex items-center gap-1.5"><span aria-hidden className="h-3 w-3 bg-gold" />{T("quota.foreign")}</span>
            <span className="inline-flex items-center gap-1.5"><span aria-hidden className="h-3 w-3 bg-warm-grey" />{T("quota.thai")}</span>
            <span className="inline-flex items-center gap-1.5"><span aria-hidden className="h-3 w-3 ring-2 ring-forest" />{T("quota.yours")}</span>
          </p>
        </div>
        <div aria-live="polite">
          {mode === "building" ? (
            <>
              <p className="font-display text-6xl text-forest"><span className="num">49%</span></p>
              <p className="mt-3 text-[17px]">{T("quota.buildingResult")}</p>
            </>
          ) : (
            <>
              <div className="mb-4 aspect-[3/2] max-w-xs bg-gold" aria-hidden />
              <p className="font-display text-6xl text-forest"><span className="num">100%</span></p>
              <p className="mt-3 text-[17px]">{T("quota.unitResult")}</p>
            </>
          )}
        </div>
      </div>
      <p className="mt-6 border-t border-warm-grey pt-4 text-sm text-graphite/80">{T("quota.note")}</p>
    </section>
  );
}
