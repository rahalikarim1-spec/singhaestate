import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Bi, Ctx } from "@/types";
import { href as lhref, t } from "@/lib/i18n";
import { data } from "@/lib/data";
import { homeFindings, homeMetrics } from "@/content/home";
import { T } from "../shared/T";
import { MetricCard } from "../shared/MetricCard";
import { ConceptArt } from "../shared/ConceptArt";
import { SourceLink } from "../shared/SourceLink";
import { QuotaIllustration } from "../interactive/QuotaIllustration";
import { Funnel } from "../interactive/Funnel";
import { ECOSYSTEM } from "./ComponentBlock";
import * as S from "./Sections";

const Section = ({ children, dark = false, id }: { children: React.ReactNode; dark?: boolean; id?: string }) => (
  <section id={id} className={dark ? "bg-forest text-ivory" : ""}><div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">{children}</div></section>
);
const H2 = ({ children, dark }: { children: React.ReactNode; dark?: boolean }) => <h2 className={`font-display mb-8 max-w-4xl text-3xl md:text-5xl ${dark ? "text-ivory" : "text-forest"}`}>{children}</h2>;
const Btn = ({ href, children, kind = "primary" }: { href: string; children: React.ReactNode; kind?: "primary" | "ghost" | "light" }) => (
  <Link href={href} className={`inline-flex items-center gap-2 px-6 py-3 text-[15px] font-medium transition ${kind === "primary" ? "bg-gold text-forest hover:bg-soft-gold" : kind === "ghost" ? "border border-gold text-gold hover:bg-gold hover:text-forest" : "border border-white/40 text-ivory hover:border-gold hover:text-gold"}`}>{children}</Link>
);

export function Home({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const rm = data.strategy.roadmap;
  return (
    <>
      {/* 1 — Hero */}
      <section className="relative isolate overflow-hidden bg-deep text-ivory">
        <ConceptArt variant={1} locale={L} className="absolute inset-0 -z-10 opacity-50" label={false} />
        <div className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-36">
          <p className="tracking-eyebrow text-xs font-semibold uppercase text-gold">{L === "ar" ? "إحاطة استراتيجية سرية" : "Confidential strategic briefing"}</p>
          <p className="tracking-eyebrow mt-1 text-xs uppercase text-ivory/70">{L === "ar" ? "أُعدّت من أجل سينغا إستيت" : "Prepared for Singha Estate"}</p>
          <h1 className="font-display mt-6 max-w-5xl text-5xl md:text-7xl lg:text-[5.5rem]">{L === "ar" ? "محفظة عقارية رائدة، وآفاق جديدة للنمو في أسواق الخليج العربي" : "Unlocking the GCC Luxury Real Estate Opportunity"}</h1>
          {ctx.bilingual && <p className="bi-sec mt-3 text-xl" lang={L === "en" ? "ar" : "en"} dir={L === "en" ? "rtl" : "ltr"}>{L === "en" ? "محفظة عقارية رائدة، وآفاق جديدة للنمو في أسواق الخليج العربي" : "Unlocking the GCC Luxury Real Estate Opportunity"}</p>}
          <p className="mt-8 max-w-3xl text-lg text-ivory/85 md:text-xl">{L === "ar" ? "منظومة متكاملة لاستقطاب المستثمرين الخليجيين من خلال دراسة السوق، والمحتوى العربي المتخصص، والتثقيف العقاري، واستراتيجيات التسويق القابلة للقياس." : "A strategic framework designed to connect Singha Estate's residential portfolio with qualified Gulf investors through native Arabic communication, market intelligence, legal education and measurable acquisition strategies."}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Btn href={lhref(L, "opportunity")}>{L === "ar" ? "اكتشف فرصة النمو" : "Explore the Growth Opportunity"} <ArrowRight size={16} aria-hidden className="rtl:rotate-180" /></Btn>
            <Btn href={lhref(L, "intelligence")} kind="ghost">{L === "ar" ? "اطّلع على ذكاء السوق" : "View Market Intelligence"}</Btn>
            <Btn href={lhref(L, "investor-experience")} kind="light">{L === "ar" ? "جرّب رحلة المستثمر العربي" : "Experience the Arabic Investor Journey"}</Btn>
          </div>
          <p className="mt-10 max-w-2xl text-xs text-soft-gold">{t(L, "common.conceptImage")} · {t(L, "common.notOfficial")}</p>
        </div>
      </section>

      {/* 2 — Metrics */}
      <Section dark>
        <H2 dark>{L === "ar" ? "المؤشرات التنفيذية الرئيسية" : "Key executive metrics"}</H2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{homeMetrics.map((m) => <MetricCard key={m.label.en} m={m} ctx={ctx} dark />)}</div>
      </Section>

      {/* 3 — Findings */}
      <Section id="findings">
        <H2>{L === "ar" ? "النتائج التنفيذية" : "Executive findings"}</H2>
        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {homeFindings.map((f) => (
            <li key={f.n}><Link href={lhref(L, f.href)} className="thin-border group flex h-full flex-col bg-white p-6 transition hover:border-warm-gold">
              <span className="font-display num text-4xl text-gold-ink">{f.n}</span>
              <h3 className="font-display mt-3 text-xl text-forest"><T b={f.title} ctx={ctx} /></h3>
              <p className="mt-2 flex-1 text-sm"><T b={f.body} ctx={ctx} /></p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-gold-ink">{t(L, "common.viewAnalysis")} <ArrowRight size={14} aria-hidden className="rtl:rotate-180" /></span>
            </Link></li>
          ))}
        </ol>
      </Section>

      {/* 4 — Why GCC, Why Thailand */}
      <Section dark>
        <H2 dark>{L === "ar" ? "لماذا الخليج، ولماذا تايلاند" : "Why GCC, why Thailand"}</H2>
        <p className="mb-8 max-w-3xl text-ivory/80">{L === "ar" ? "فرضية مدعومة بالبحث — وليست حقيقة مؤكدة. ليس كل زائر خليجي ثري لتايلاند مستثمراً محتملاً." : "A hypothesis supported by research — not a confirmed fact. Not every wealthy Gulf visitor to Thailand is a potential investor."}</p>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {[[B2("Direct real estate demand", "طلب عقاري مباشر"), B2("Small in the Arabic sample", "صغير في العيّنة العربية")], [B2("Indirect international investment", "استثمار دولي غير مباشر"), B2("Present; Dubai dominates", "موجود؛ وتهيمن دبي")], [B2("Luxury lifestyle interest", "اهتمام بأسلوب الحياة الفاخر"), B2("Not proof of property intent", "ليس دليلاً على نية الشراء")], [B2("Property ownership education", "تثقيف التملك العقاري"), B2("High-volume questions worldwide", "أسئلة مرتفعة الحجم عالمياً")], [B2("Residency questions", "أسئلة الإقامة"), B2("Often asked alongside ownership", "تُطرح غالباً مع التملك")]].map(([a, b]) => (
            <div key={a.en} className="border border-white/15 p-5"><h3 className="font-display text-lg text-gold"><T b={a} ctx={ctx} /></h3><p className="mt-2 text-sm text-ivory/80"><T b={b} ctx={ctx} /></p></div>
          ))}
        </div>
        <div className="mt-8"><Btn href={lhref(L, "opportunity/gcc-audience")} kind="ghost">{t(L, "common.viewAnalysis")}</Btn></div>
      </Section>

      {/* 5 — Ecosystem */}
      <Section><Funnel stages={ECOSYSTEM} ctx={ctx} chain heading={L === "ar" ? "منظومة الاستقطاب" : "The acquisition ecosystem"} /></Section>

      {/* 6 — Legal opportunity */}
      <section className="bg-white"><div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <H2>{L === "ar" ? "الفرصة النظامية" : "The legal opportunity"}</H2>
        <S.OwnershipHeadline ctx={ctx} />
        <div className="mt-8"><QuotaIllustration locale={L} /></div>
        <div className="mt-8"><S.LTRCard ctx={ctx} /></div>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li><SourceLink href="https://www.thailand.go.th/public/useful-information-detail/010_014" locale={L}>{L === "ar" ? "مصدر حكومي رسمي: التملك" : "Official source: ownership"}</SourceLink></li>
          <li><SourceLink href="https://ltr.boi.go.th/" locale={L}>{L === "ar" ? "مصدر رسمي: مجلس الاستثمار LTR" : "Official source: BOI LTR"}</SourceLink></li>
          <li><Link href={lhref(L, "opportunity/ltr-visa")} className="underline underline-offset-4">{L === "ar" ? "تحديثات 2025" : "2025 LTR updates"}</Link></li>
        </ul>
        <p className="mt-4 text-xs text-graphite/70">{t(L, "legal.disclaimer")}</p>
      </div></section>

      {/* 7 — Investor experience */}
      <Section dark>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <ConceptArt variant={2} locale={L} className="aspect-[4/3]" />
          <div>
            <p className="tracking-eyebrow text-xs uppercase text-gold">{t(L, "common.concept")}</p>
            <h2 className="font-display mt-3 text-3xl md:text-5xl">{L === "ar" ? "امتلك عنوانك في قلب بانكوك." : "Your Exclusive Address in Bangkok."}</h2>
            <p className="mt-5 max-w-xl text-ivory/85">{L === "ar" ? "مفهوم حي لرحلة المستثمر العربي حول THE EXTRO، مع تثقيف التملك والإقامة والاستشارة الخاصة." : "A live concept of the Arabic investor journey around THE EXTRO, with ownership and residency education and a private consultation."}</p>
            <div className="mt-8"><Btn href={lhref(L, "investor-experience")}>{L === "ar" ? "جرّب رحلة المستثمر العربي" : "Experience the Arabic Investor Journey"}</Btn></div>
          </div>
        </div>
      </Section>

      {/* 8 — Roadmap */}
      <Section>
        <H2>{L === "ar" ? "خارطة طريق الـ 90 يوماً" : "90-day roadmap"}</H2>
        <ol className="grid gap-4 md:grid-cols-3">
          {rm.map((p, i) => (<li key={p.id} className="thin-border bg-white p-6"><p className="tracking-eyebrow text-[11px] font-semibold uppercase text-gold-ink">{t(L, "common.days")} <span className="num">{p.days}</span></p><h3 className="font-display mt-1 text-2xl text-forest">{i + 1}. {(p.title as Bi)[L]}</h3><p className="mt-2 text-sm">{(p.objective as Bi)[L]}</p><p className="mt-3 text-sm text-graphite/80"><strong>{t(L, "common.deliverable")}:</strong> {(p.deliverable as Bi)[L]}</p></li>))}
        </ol>
        <div className="mt-8"><Link href={lhref(L, "strategy/roadmap")} className="inline-flex items-center gap-1.5 text-gold-ink underline underline-offset-4">{t(L, "common.viewAnalysis")} <ArrowRight size={14} aria-hidden className="rtl:rotate-180" /></Link></div>
      </Section>

      {/* 9 — Growth partner */}
      <Section dark>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div><p className="tracking-eyebrow text-xs uppercase text-gold">{L === "ar" ? "شريك النمو" : "Growth partner"}</p>
            <h2 className="font-display mt-3 text-3xl md:text-5xl">Wadhah Belhassen</h2>
            <p className="mt-2 text-gold">{data.profile.title[L]}</p>
            <p className="mt-6 max-w-xl text-ivory/85">{data.profile.arabic[L]}</p>
            <div className="mt-8 flex flex-wrap gap-3"><Btn href={lhref(L, "about")} kind="ghost">{t(L, "nav.about")}</Btn></div></div>
          <ul className="grid content-start gap-2 text-ivory/90">{data.profile.headline.map((h) => <li key={h.en} className="border-b border-white/15 py-2 font-display text-xl">{h[L]}</li>)}
            <li className="pt-2 text-sm text-ivory/70">{data.profile.experience[L]} · GCC · Europe · North Africa · Asia</li></ul>
        </div>
      </Section>

      {/* 10 — Final CTA */}
      <Section>
        <div className="bg-forest p-8 text-ivory md:p-14">
          <h2 className="font-display text-3xl md:text-5xl">{L === "ar" ? "ناقش إطار الشراكة الاستراتيجية" : "Discuss the Strategic Partnership"}</h2>
          <p className="mt-4 max-w-2xl text-ivory/80">{L === "ar" ? "أبعد من الترجمة، وأبعد من الإعلان، نحو نمو تجاري قابل للقياس." : "Beyond Translation. Beyond Advertising. Beyond Lead Generation."}</p>
          <div className="mt-8 flex flex-wrap gap-3"><Btn href={lhref(L, "partnership")}>{L === "ar" ? "ناقش إطار الشراكة" : "Discuss the Partnership"}</Btn><Btn href={lhref(L, "present")} kind="light">{t(L, "nav.presentation")}</Btn></div>
        </div>
      </Section>
    </>
  );
}
function B2(en: string, ar: string): Bi { return { en, ar }; }
