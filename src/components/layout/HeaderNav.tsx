"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, Presentation, Languages, Columns2, LogOut } from "lucide-react";
import type { Locale } from "@/types";

export interface NavItem { key: string; slug: string; label: string; children: { slug: string; label: string }[] }
export interface HeaderLabels {
  brand: string; sub: string; menu: string; close: string; primary: string; language: string; bilingualOn: string; bilingualOff: string;
  presentation: string; logout: string; about: string; evidence: string; methodology: string; skip: string;
}

const strip = (p: string) => p.replace(/^\/(en|ar)(?=\/|$)/, "") || "/";

export function HeaderNav({ locale, nav, labels, bilingual }: { locale: Locale; nav: NavItem[]; labels: HeaderLabels; bilingual: boolean }) {
  const pathname = usePathname();
  const search = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [bi, setBi] = useState(bilingual);
  const drawerRef = useRef<HTMLDivElement>(null);
  const rel = strip(pathname);
  const href = (slug: string) => (slug ? `/${locale}/${slug}` : `/${locale}`);
  const isActive = (slug: string) => (slug === "" ? rel === "/" : rel === `/${slug}` || rel.startsWith(`/${slug}/`));
  const otherLocale: Locale = locale === "en" ? "ar" : "en";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    drawerRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function switchLocale(e: React.MouseEvent) {
    e.preventDefault();
    const qs = search.toString();
    router.push(`/${otherLocale}${rel === "/" ? "" : rel}${qs ? `?${qs}` : ""}${window.location.hash}`);
  }
  function toggleBilingual() {
    const next = !bi;
    document.cookie = `sg_bi=${next ? "1" : "0"}; path=/; max-age=31536000; samesite=strict`;
    setBi(next);
    router.refresh();
  }
  const langHref = `/${otherLocale}${rel === "/" ? "" : rel}`;

  const utility = (cls: string) => (
    <div className={cls}>
      <a href={langHref} onClick={switchLocale} hrefLang={otherLocale} lang={otherLocale} className="inline-flex items-center gap-1.5 border border-white/25 px-3 py-1.5 text-sm hover:border-gold hover:text-gold" aria-label={labels.language}>
        <Languages size={15} aria-hidden /> {labels.language}
      </a>
      <button type="button" onClick={toggleBilingual} aria-pressed={bi} className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-sm hover:border-gold hover:text-gold ${bi ? "border-gold text-gold" : "border-white/25"}`}>
        <Columns2 size={15} aria-hidden /> {bi ? labels.bilingualOn : labels.bilingualOff}
      </button>
      <Link href={href("present")} className="inline-flex items-center gap-1.5 border border-white/25 px-3 py-1.5 text-sm hover:border-gold hover:text-gold">
        <Presentation size={15} aria-hidden /> {labels.presentation}
      </Link>
    </div>
  );

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/10 bg-forest text-ivory">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:bg-gold focus:px-3 focus:py-2 focus:text-forest">{labels.skip}</a>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 md:px-8">
        <Link href={href("")} className="flex min-w-0 flex-col leading-tight">
          <span className="font-display truncate text-lg text-ivory">{labels.brand}</span>
          <span className="tracking-eyebrow hidden text-[10px] uppercase text-gold sm:block">{labels.sub}</span>
        </Link>
        <nav aria-label={labels.primary} className="hidden items-center gap-1 lg:flex">
          {nav.map((n, idx) => (
            <div key={n.key} className="group relative">
              <Link href={href(n.slug)} aria-current={isActive(n.slug) ? "page" : undefined} className={`inline-flex items-center gap-1 px-3 py-5 text-sm hover:text-gold ${isActive(n.slug) ? "text-gold shadow-[inset_0_-2px_0_var(--color-gold)]" : ""}`}>
                {n.label}
                {n.children.length > 0 && <ChevronDown size={13} aria-hidden />}
              </Link>
              {n.children.length > 0 && (
                <div className={`invisible absolute ${idx >= nav.length - 3 ? "end-0" : "start-0"} top-full z-50 min-w-64 border border-white/10 bg-deep py-2 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100`}>
                  {n.children.map((c) => (
                    <Link key={c.slug} href={href(c.slug)} className="block px-4 py-2 text-sm text-ivory/90 hover:bg-white/5 hover:text-gold">{c.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        {utility("hidden items-center gap-2 xl:flex")}
        <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 border border-white/25 px-3 py-2 text-sm lg:hidden" aria-expanded={open} aria-controls="mobile-drawer">
          <Menu size={18} aria-hidden /> {labels.menu}
        </button>
      </div>
      {/* Tablet/desktop secondary utilities when xl is too narrow */}
      <div className="hidden border-t border-white/10 px-4 py-1.5 lg:block xl:hidden">{utility("flex flex-wrap items-center justify-end gap-2")}</div>

      {open && (
        <div id="mobile-drawer" ref={drawerRef} role="dialog" aria-modal="true" aria-label={labels.menu} className="fixed inset-0 z-50 overflow-y-auto bg-forest pb-[env(safe-area-inset-bottom)] lg:hidden">
          <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
            <span className="font-display text-lg">{labels.brand}</span>
            <button type="button" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 border border-white/25 px-3 py-2 text-sm"><X size={18} aria-hidden /> {labels.close}</button>
          </div>
          <nav aria-label={labels.primary} className="px-4 py-4">
            {nav.map((n) => (
              <div key={n.key} className="border-b border-white/10 py-3">
                <Link href={href(n.slug)} className={`font-display block text-2xl ${isActive(n.slug) ? "text-gold" : ""}`}>{n.label}</Link>
                {n.children.length > 0 && (
                  <ul className="mt-2 grid gap-1 ps-3 text-[15px] text-ivory/80">
                    {n.children.map((c) => (<li key={c.slug}><Link href={href(c.slug)} className="block py-1 hover:text-gold">{c.label}</Link></li>))}
                  </ul>
                )}
              </div>
            ))}
            <div className="grid gap-1 py-3 text-ivory/80">
              {[["about", labels.about], ["evidence", labels.evidence], ["methodology", labels.methodology]].map(([s, l]) => (<Link key={s} href={href(s)} className="py-1.5">{l}</Link>))}
            </div>
            {utility("flex flex-wrap gap-2 py-4")}
            <form action="/api/auth/logout" method="post" className="py-2">
              <button type="submit" className="inline-flex items-center gap-2 text-sm text-ivory/70"><LogOut size={15} aria-hidden /> {labels.logout}</button>
            </form>
          </nav>
        </div>
      )}
    </header>
  );
}
