import type { EvidenceStatus, Locale } from "@/types";
import { t } from "@/lib/i18n";

const STYLE: Record<EvidenceStatus, string> = {
  "verified-official": "bg-[#dfe9df] text-[#1d3a2a] border-[#9db89f]",
  "user-observation": "bg-[#efe6d0] text-[#5c4718] border-[#cdb887]",
  "third-party": "bg-[#e3e6ea] text-[#2e3a47] border-[#b3bcc7]",
  hypothesis: "bg-[#ebe3f0] text-[#47345a] border-[#c4b3d1]",
  pending: "bg-[#f4e4d6] text-[#6b3d17] border-[#d9b494]",
  historical: "bg-[#e6e3dc] text-[#3c3a33] border-[#bcb8ac]",
  illustrative: "bg-[#e0ecec] text-[#1d4a4a] border-[#a3c2c2]",
};

export function EvidenceBadge({ status, locale, className = "" }: { status: EvidenceStatus; locale: Locale; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-medium leading-5 ${STYLE[status]} ${className}`} title={t(locale, "common.status")}>
      <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {t(locale, `status.${status}`)}
    </span>
  );
}
