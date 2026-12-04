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
        <div ref={panel} id="strategic-navigator-panel" role="dialog" aria-label={label} className="mb-3 max-h-[70dvh] w-[min(20rem,calc(100vw-2rem))] overflow-y-auto border border-forest/15 bg-ivory p-4 text-forest shadow-xl text-ivory shadow-2xl">
          <p className="tracking-eyebrow mb-2 text-[11px] uppercase text-gold-ink">{label}</p>
          <ul className="grid">
            {items.map((i) => (<li key={i.slug}><Link href={href(i.slug)} className="block border-b border-forest/10 py-2 text-sm hover:text-gold-ink">{i.label}</Link></li>))}
          </ul>
          {ctxLinks && (ctxLinks.links.length > 0 || ctxLinks.evidence) && (
            <div className="mt-4">
              <p className="tracking-eyebrow mb-1 text-[11px] uppercase text-gold-ink">{contextualLabel}</p>
              <ul className="grid">
                {ctxLinks.evidence && <li><Link href={`${href(evidenceSlug)}#${ctxLinks.evidence}`} className="block py-1.5 text-sm text-gold-ink">◆ {evidenceLabel}</Link></li>}
                {ctxLinks.links.map((l) => (<li key={l.slug}><Link href={href(l.slug)} className="block py-1.5 text-sm text-forest/80 hover:text-gold-ink">→ {l.title[locale]}</Link></li>))}
              </ul>
            </div>
          )}
        </div>
      )}
      <button ref={btn} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="strategic-navigator-panel"
        className="ms-auto flex items-center gap-2 border border-forest/20 bg-ivory/95 px-3 py-2 text-xs tracking-wide text-forest shadow-md backdrop-blur transition hover:border-gold hover:text-gold-ink">
        {open ? <X size={14} aria-hidden /> : <Compass size={14} aria-hidden />}
        <span>{label}</span>
      </button>
    </div>
  );
}
