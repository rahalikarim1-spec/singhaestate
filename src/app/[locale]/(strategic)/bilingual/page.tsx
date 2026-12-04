import { notFound } from "next/navigation";
import { isLocale, mkCtx, t } from "@/lib/i18n";
import { data } from "@/lib/data";
import type { Bi } from "@/types";
import * as S from "@/components/sections/Sections";
import { Disclaimer } from "@/components/shared/Disclaimer";

const rows: { k: string; v: Bi }[] = [
  { k: "Hero headline", v: { en: "Unlocking the GCC Luxury Real Estate Opportunity", ar: "محفظة عقارية رائدة، وآفاق جديدة للنمو في أسواق الخليج العربي" } },
  { k: "Investor headline", v: { en: "Your Exclusive Address in Bangkok.", ar: "امتلك عنوانك في قلب بانكوك." } },
  { k: "Final CTA", v: { en: "Discuss the Strategic Partnership", ar: "ناقش إطار الشراكة الاستراتيجية" } },
  { k: "Positioning", v: { en: "Beyond Translation. Beyond Advertising. Beyond Lead Generation.", ar: "أبعد من الترجمة، وأبعد من الإعلان، نحو نمو تجاري قابل للقياس." } },
  { k: "Legal headline", v: { en: "49% of the condominium. 100% of an individual unit.", ar: "49% من المبنى. و100% من الوحدة." } },
];

export default async function BilingualPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ctx = mkCtx(locale, false);
  const en = mkCtx("en"); const ar = mkCtx("ar");
  return (
    <main id="main" className="mx-auto max-w-[1440px] px-4 py-14 md:px-8">
      <h1 className="font-display text-4xl text-forest md:text-5xl">{t(locale, "bilingual.compareTitle")}</h1>
      <p className="mt-3 max-w-3xl">{locale === "ar" ? "الصياغة العربية مكتوبة أصلاً وليست ترجمة حرفية؛ تُراجَع من متحدث أصلي قبل أي استخدام خارجي." : "Arabic copy is written natively, not literally translated; it requires native-speaker review before any external use."}</p>
      <div className="mt-10 grid gap-px bg-warm-gold/40 md:grid-cols-2">
        {(["en", "ar"] as const).map((l) => (<div key={l} lang={l} dir={l === "ar" ? "rtl" : "ltr"} className="bg-ivory p-6"><p className="tracking-eyebrow text-xs font-semibold text-gold-ink">{l.toUpperCase()}</p>
          <dl className="mt-4 grid gap-5">{rows.map((r) => (<div key={r.k}><dt className="text-xs uppercase text-graphite/60">{r.k}</dt><dd className="font-display mt-1 text-xl text-forest">{r.v[l]}</dd></div>))}</dl></div>))}
      </div>
      <section className="mt-14 grid gap-px bg-warm-gold/40 md:grid-cols-2">
        <div lang="en" dir="ltr" className="bg-ivory p-6"><S.CreativeConcepts ctx={en} /></div>
        <div lang="ar" dir="rtl" className="bg-ivory p-6"><S.CreativeConcepts ctx={ar} /></div>
      </section>
      <section className="mt-14 grid gap-px bg-warm-gold/40 md:grid-cols-2">
        <div lang="en" dir="ltr" className="bg-ivory p-6"><S.BuyerPersonas ctx={en} /></div>
        <div lang="ar" dir="rtl" className="bg-ivory p-6"><S.BuyerPersonas ctx={ar} /></div>
      </section>
      <section className="mt-14 grid gap-px bg-warm-gold/40 md:grid-cols-2">
        <div lang="en" dir="ltr" className="bg-ivory p-6"><Disclaimer ctx={en} /></div>
        <div lang="ar" dir="rtl" className="bg-ivory p-6"><Disclaimer ctx={ar} /></div>
      </section>
      <p className="mt-8 text-xs text-graphite/60">{data.company ? "" : ""}{ctx.locale === "ar" ? "أُعدّ بواسطة Arabic Market Asia" : "Prepared by Arabic Market Asia"}</p>
    </main>
  );
}
