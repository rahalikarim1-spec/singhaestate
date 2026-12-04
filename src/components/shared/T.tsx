import type { Bi, Ctx, Locale } from "@/types";
import { dirOf, other } from "@/lib/i18n";

/** Renders bilingual text. In bilingual mode, shows the other language beneath with correct lang/dir. */
export function T({ b, ctx, as: As = "span" }: { b: Bi; ctx: Ctx; as?: "span" | "div" | "p" }) {
  const o: Locale = other(ctx.locale);
  if (!ctx.bilingual) return <>{b[ctx.locale]}</>;
  return (
    <>
      {b[ctx.locale]}
      <As className="bi-sec" lang={o} dir={dirOf(o)}>
        {b[o]}
      </As>
    </>
  );
}

/** Plain string with explicit direction for mixed-direction terms (e.g. Latin terms inside Arabic). */
export function Term({ children }: { children: React.ReactNode }) {
  return <bdi className="ltr-term">{children}</bdi>;
}
