"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function DemoBar() {
  const pathname = usePathname(); const sp = useSearchParams(); const router = useRouter();
  const mgmt = sp.get("view") === "management";
  const isLanding = /^\/(en|ar)\/investor-experience\/?$/.test(pathname);
  const set = (m: boolean) => router.replace(`${pathname}${m ? "?view=management" : ""}${window.location.hash}`, { scroll: false });
  const btn = (on: boolean) => `px-4 py-1.5 text-xs tracking-wide transition ${on ? "bg-ivory text-forest" : "text-ivory/80 hover:text-ivory"}`;
  return (
    <div className="no-print bg-forest text-ivory" dir="ltr" lang="en">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2 md:px-10">
        <p className="text-[11px] text-ivory/70">Concept demonstration. Not an official Singha Estate website.</p>
        <div className="flex items-center gap-4">
          {isLanding && (<div role="group" aria-label="Demonstration mode" className="flex border border-ivory/30"><button type="button" aria-pressed={!mgmt} onClick={() => set(false)} className={btn(!mgmt)}>Investor View</button><button type="button" aria-pressed={mgmt} onClick={() => set(true)} className={btn(mgmt)}>Management View</button></div>)}
          <Link href="/en" className="text-xs underline underline-offset-4 hover:text-gold">Back to Strategic Presentation</Link>
        </div>
      </div>
    </div>
  );
}
