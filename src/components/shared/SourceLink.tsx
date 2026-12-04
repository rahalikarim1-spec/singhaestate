import { ExternalLink } from "lucide-react";
import type { Locale } from "@/types";
import { t } from "@/lib/i18n";

export function SourceLink({ href, children, locale, className = "" }: { href: string; children: React.ReactNode; locale: Locale; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" className={`inline-flex items-center gap-1.5 underline decoration-current/30 underline-offset-4 hover:decoration-current ${className}`}>
      <span>{children}</span>
      <ExternalLink aria-hidden size={13} className="shrink-0 opacity-70" />
      <span className="sr-only">({t(locale, "common.external")})</span>
    </a>
  );
}
