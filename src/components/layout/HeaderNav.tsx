"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import type { Locale } from "@/types";

export interface NavItem { key: string; slug: string; label: string; children: { slug: string; label: string }[] }
export interface HeaderLabels {
  brand: string; sub: string; menu: string; close: string; primary: string; cta: string; skip: string;
}
const strip = (p: string) => p.replace(/^\/(en|ar)(?=\/|$)/, "") || "/";

export function HeaderNav({ locale, nav, labels }: { locale: Locale; nav: NavItem[]; labels: HeaderLabels }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const rel = strip(pathname);
  const href = (slug: string) => (slug ? `/${locale}/${slug}` : `/${locale}`);
  const isActive = (slug: string) => (slug === "" ? rel === "/" : rel === `/${slug}` || rel.startsWith(`/${slug}/`));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    drawerRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const cta = "bg-forest px-5 py-2.5 text-[13px] font-medium tracking-wide text-ivory transition hover:bg-gold";
  return (
    <header className="no-print sticky top-0 z-40 border-b border-forest/10 bg-ivory/95 text-forest backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:bg-forest focus:px-3 focus:py-2 focus:text-ivory">{labels.skip}</a>
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-6 px-4 md:px-10">
        <Link href={href("")} className="flex min-w-0 flex-col leading-tight">
          <span className="font-display truncate text-lg">{labels.brand}</span>
          <span className="tracking-eyebrow hidden text-[9px] uppercase text-gold-ink sm:block">{labels.sub}</span>
        </Link>
        <nav aria-label={labels.primary} className="hidden items-center gap-1 lg:flex">
          {nav.map((n, idx) => (
            <div key={n.key} className="group relative">
              <Link href={href(n.slug)} aria-current={isActive(n.slug) ? "page" : undefined} className={`inline-flex items-center gap-1 px-3.5 py-6 text-[13px] tracking-wide hover:text-gold-ink ${isActive(n.slug) ? "text-gold-ink shadow-[inset_0_-1px_0_var(--color-gold)]" : ""}`}>
                {n.label}{n.children.length > 0 && n.key !== "investor" && <ChevronDown size={12} aria-hidden />}
              </Link>
              {n.children.length > 0 && n.key !== "investor" && (
                <div className={`invisible absolute ${idx >= nav.length - 3 ? "end-0" : "start-0"} top-full z-50 min-w-64 border border-forest/10 bg-ivory py-2 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100`}>
                  {n.children.map((c) => (<Link key={c.slug} href={href(c.slug)} className="block px-4 py-2 text-[13px] hover:bg-stone/60 hover:text-gold-ink">{c.label}</Link>))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <Link href={href("partnership")} className={`${cta} hidden lg:inline-block`}>{labels.cta}</Link>
        <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 border border-forest/25 px-3 py-2 text-sm lg:hidden" aria-expanded={open} aria-controls="mobile-drawer"><Menu size={18} aria-hidden /> {labels.menu}</button>
      </div>
      {open && (
        <div id="mobile-drawer" ref={drawerRef} role="dialog" aria-modal="true" aria-label={labels.menu} className="fixed inset-0 z-50 overflow-y-auto bg-ivory pb-[env(safe-area-inset-bottom)] lg:hidden">
          <div className="flex h-[68px] items-center justify-between border-b border-forest/10 px-4">
            <span className="font-display text-lg">{labels.brand}</span>
            <button type="button" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 border border-forest/25 px-3 py-2 text-sm"><X size={18} aria-hidden /> {labels.close}</button>
          </div>
          <nav aria-label={labels.primary} className="px-5 py-4">
            {nav.map((n) => (
              <div key={n.key} className="border-b border-forest/10 py-3">
                <Link href={href(n.slug)} className={`font-display block text-2xl ${isActive(n.slug) ? "text-gold-ink" : ""}`}>{n.label}</Link>
                {n.children.length > 0 && n.key !== "investor" && (<ul className="mt-2 grid gap-1 ps-3 text-[15px] text-forest/75">{n.children.map((c) => (<li key={c.slug}><Link href={href(c.slug)} className="block py-1">{c.label}</Link></li>))}</ul>)}
              </div>
            ))}
            <Link href={href("partnership")} className={`${cta} mt-6 block text-center`}>{labels.cta}</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
