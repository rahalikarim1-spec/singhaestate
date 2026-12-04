"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Compass, X } from "lucide-react";
import type { Locale } from "@/types";
import type { QuickMap } from "@/content/registry";

export interface NavigatorItem { slug: string; label: string }

export function StrategicNavigator({ locale, label, items, contextualLabel, quick, evidenceLabel, evidenceSlug = "evidence" }: {
  locale: Locale; label: string; items: NavigatorItem[]; contextualLabel: string; quick: QuickMap; evidenceLabel: string; evidenceSlug?: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const rel = pathname.replace(/^\/(en|ar)\/?/, "").replace(/\/$/, "");
  const ctxLinks = quick[rel];
  const href = (s: string) => (s ? `/${locale}/${s}` : `/${locale}`);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const onClick = (e: MouseEvent) => { if (!panel.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [open]);

  return (
    <div className="sg-navigator no-print fixed bottom-[max(1rem,env(safe-area-inset-bottom))] end-[max(1rem,env(safe-area-inset-right))] z-30">
      {open && (
        <div ref={panel} id="strategic-navigator-panel" role="dialog" aria-label={label} className="mb-3 max-h-[70dvh] w-[min(20rem,calc(100vw-2rem))] overflow-y-auto border border-gold/40 bg-deep p-4 text-ivory shadow-2xl">
          <p className="tracking-eyebrow mb-2 text-[11px] uppercase text-gold">{label}</p>
          <ul className="grid">
            {items.map((i) => (<li key={i.slug}><Link href={href(i.slug)} className="block border-b border-white/10 py-2 text-sm hover:text-gold">{i.label}</Link></li>))}
          </ul>
          {ctxLinks && (ctxLinks.links.length > 0 || ctxLinks.evidence) && (
            <div className="mt-4">
              <p className="tracking-eyebrow mb-1 text-[11px] uppercase text-gold">{contextualLabel}</p>
              <ul className="grid">
                {ctxLinks.evidence && <li><Link href={`${href(evidenceSlug)}#${ctxLinks.evidence}`} className="block py-1.5 text-sm text-soft-gold hover:text-gold">◆ {evidenceLabel}</Link></li>}
                {ctxLinks.links.map((l) => (<li key={l.slug}><Link href={href(l.slug)} className="block py-1.5 text-sm text-ivory/85 hover:text-gold">→ {l.title[locale]}</Link></li>))}
              </ul>
            </div>
          )}
        </div>
      )}
      <button ref={btn} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="strategic-navigator-panel"
        className="ms-auto flex items-center gap-2 border border-gold bg-forest px-4 py-3 text-sm font-medium text-gold shadow-xl transition hover:bg-deep">
        {open ? <X size={18} aria-hidden /> : <Compass size={18} aria-hidden />}
        <span>{label}</span>
      </button>
    </div>
  );
}
