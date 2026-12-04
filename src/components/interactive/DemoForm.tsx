"use client";
import { useState } from "react";
import type { Ctx } from "@/types";
import { t } from "@/lib/i18n";

const COUNTRIES = [["sa", "Saudi Arabia", "المملكة العربية السعودية"], ["ae", "United Arab Emirates", "الإمارات العربية المتحدة"], ["qa", "Qatar", "قطر"], ["kw", "Kuwait", "الكويت"], ["bh", "Bahrain", "البحرين"], ["om", "Oman", "سلطنة عمان"], ["other", "Other", "أخرى"]];

export function DemoForm({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const T = (k: string) => t(L, `form.${k}`);
  const [done, setDone] = useState<null | Record<string, string>>(null);
  const [interests, setInterests] = useState<string[]>([]);
  const sel = "thin-border mt-1 w-full bg-white px-3 py-2.5 text-[15px] font-normal";
  const opts = (keys: string[]) => keys.map((k) => <option key={k} value={k}>{T(k)}</option>);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // demonstration only: nothing is sent anywhere
    const fd = new FormData(e.currentTarget);
    const r: Record<string, string> = {};
    for (const k of ["country", "language", "category", "budget", "purpose", "timeline", "method"]) r[k] = String(fd.get(k) ?? "");
    setDone({ ...r, interests: interests.map((i) => T(i)).join(" · ") });
  }
  const label = (k: string, children: React.ReactNode) => <label className="block text-sm font-semibold text-forest">{T(k)}{children}</label>;
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <form onSubmit={submit} className="thin-border grid gap-5 bg-white p-6 md:p-8 sm:grid-cols-2" aria-label={T("title")}>
        <h3 className="font-display text-2xl text-forest sm:col-span-2">{T("title")}</h3>
        <p className="border-s-4 border-gold bg-ivory p-3 text-sm sm:col-span-2" role="note">{T("local")}</p>
        {label("country", <select name="country" required className={sel} defaultValue=""><option value="" disabled>{T("select")}</option>{COUNTRIES.map(([k, en, ar]) => <option key={k} value={k}>{L === "ar" ? ar : en}</option>)}</select>)}
        {label("language", <select name="language" required className={sel} defaultValue=""><option value="" disabled>{T("select")}</option>{opts(["arabic", "english"])}</select>)}
        {label("category", <select name="category" required className={sel} defaultValue=""><option value="" disabled>{T("select")}</option>{opts(["condo", "house", "undecided"])}</select>)}
        {label("budget", <select name="budget" required className={sel} defaultValue=""><option value="" disabled>{T("select")}</option>{opts(["b1", "b2", "b3", "b4"])}</select>)}
        {label("purpose", <select name="purpose" required className={sel} defaultValue=""><option value="" disabled>{T("select")}</option>{opts(["invest", "second", "relocation", "lifestyle"])}</select>)}
        {label("timeline", <select name="timeline" required className={sel} defaultValue=""><option value="" disabled>{T("select")}</option>{opts(["now", "m6", "m12", "later"])}</select>)}
        {label("method", <select name="method" required className={sel} defaultValue=""><option value="" disabled>{T("select")}</option>{opts(["online", "phone", "inperson"])}</select>)}
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-semibold text-forest">{T("interests")}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {["ownership", "luxury", "intl", "second", "ltr"].map((k) => {
              const on = interests.includes(k);
              return (
                <label key={k} className={`cursor-pointer px-4 py-2 text-sm ${on ? "bg-forest text-ivory" : "thin-border bg-white"}`}>
                  <input type="checkbox" className="sr-only" checked={on} onChange={() => setInterests((s) => (on ? s.filter((x) => x !== k) : [...s, k]))} />
                  {T(k)}
                </label>
              );
            })}
          </div>
        </fieldset>
        <div className="sm:col-span-2"><button type="submit" className="bg-forest px-6 py-3 text-ivory hover:bg-muted-green">{T("submit")}</button></div>
      </form>
      <aside aria-live="polite" className="h-fit bg-forest p-6 text-ivory">
        {done ? (
          <>
            <p className="font-display text-xl text-gold">{T("demo")}</p>
            <h4 className="tracking-eyebrow mt-5 text-[11px] uppercase text-gold">{T("summary")}</h4>
            <dl className="mt-2 grid gap-1 text-sm">
              {Object.entries(done).map(([k, v]) => v ? (<div key={k} className="flex justify-between gap-3 border-b border-white/10 py-1"><dt className="text-ivory/70">{T(k)}</dt><dd className="text-end">{["language", "category", "budget", "purpose", "timeline", "method"].includes(k) ? T(v) : k === "country" ? (COUNTRIES.find((c) => c[0] === v)?.[L === "ar" ? 2 : 1] ?? v) : v}</dd></div>) : null)}
            </dl>
          </>
        ) : (
          <p className="text-sm text-ivory/80">{T("demo")}</p>
        )}
      </aside>
    </div>
  );
}
