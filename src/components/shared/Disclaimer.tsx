import type { Ctx } from "@/types";
import { t } from "@/lib/i18n";

export function Disclaimer({ ctx }: { ctx: Ctx }) {
  const { locale } = ctx;
  return (
    <aside role="note" className="thin-border my-10 border-l-4 border-l-warm-gold bg-white p-5 text-sm text-graphite rtl:border-l rtl:border-r-4 rtl:border-r-warm-gold">
      <p className="tracking-eyebrow mb-1 text-[11px] font-semibold uppercase text-gold-ink">{t(locale, "legal.disclaimerTitle")}</p>
      <p>{t(locale, "legal.disclaimer")}</p>
      {ctx.bilingual && (
        <p lang={locale === "en" ? "ar" : "en"} dir={locale === "en" ? "rtl" : "ltr"} className="mt-2 opacity-75">
          {t(locale === "en" ? "ar" : "en", "legal.disclaimer")}
        </p>
      )}
      <p className="mt-2 text-xs opacity-70">{t(locale, "legal.verifyNote")}</p>
    </aside>
  );
}
