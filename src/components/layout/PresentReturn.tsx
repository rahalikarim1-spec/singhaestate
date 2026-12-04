"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Presentation } from "lucide-react";

export function PresentReturn({ locale, label }: { locale: string; label: string }) {
  const sp = useSearchParams();
  if (sp.get("from") !== "present") return null;
  const slide = sp.get("slide") ?? "1";
  return (
    <div className="no-print sticky top-16 z-30 border-b border-gold/40 bg-gold px-4 py-2 text-forest">
      <Link href={`/${locale}/present?slide=${encodeURIComponent(slide)}`} className="mx-auto flex max-w-[1440px] items-center gap-2 text-sm font-semibold"><Presentation size={16} aria-hidden /> {label}</Link>
    </div>
  );
}
