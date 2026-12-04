import type { Locale } from "@/types";
import { t } from "@/lib/i18n";

/** Abstract architectural line illustration. Purely conceptual — always labelled; never a depiction of a real project. */
export function ConceptArt({ variant = 1, locale, className = "", label = true }: { variant?: 1 | 2 | 3; locale: Locale; className?: string; label?: boolean }) {
  const floors = variant === 1 ? 22 : variant === 2 ? 16 : 28;
  const w = variant === 3 ? 90 : 120;
  return (
    <figure className={`relative overflow-hidden bg-deep ${className}`}>
      <svg viewBox="0 0 800 520" role="img" aria-label={t(locale, "common.conceptImage")} preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <linearGradient id={`sky${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a3035" /><stop offset="1" stopColor="#8c8374" />
          </linearGradient>
        </defs>
        <rect width="800" height="520" fill={`url(#sky${variant})`} />
        <g stroke="#e6d9bf" strokeWidth="1" fill="none" opacity="0.9">
          {/* main tower */}
          <rect x={300} y={60} width={w + 80} height={420} />
          {Array.from({ length: floors }).map((_, i) => (
            <line key={i} x1={300} x2={300 + w + 80} y1={60 + (i * 420) / floors} y2={60 + (i * 420) / floors} opacity="0.5" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={i} y1={60} y2={480} x1={300 + ((i + 1) * (w + 80)) / 6} x2={300 + ((i + 1) * (w + 80)) / 6} opacity="0.35" />
          ))}
          {/* secondary volumes */}
          <rect x={130} y={230} width={150} height={250} opacity="0.7" />
          <rect x={560 - (variant === 3 ? 40 : 0)} y={170} width={130} height={310} opacity="0.7" />
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={130} x2={280} y1={230 + i * 28} y2={230 + i * 28} opacity="0.3" />
          ))}
          <line x1="40" x2="760" y1="480" y2="480" strokeWidth="1.5" />
          <circle cx="680" cy="90" r="22" opacity="0.5" />
        </g>
      </svg>
      {label && (
        <figcaption className="absolute bottom-0 start-0 w-full bg-black/55 px-3 py-1.5 text-[11px] text-soft-gold backdrop-blur-sm">
          {t(locale, "common.conceptImage")}
        </figcaption>
      )}
    </figure>
  );
}
