import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Ctx } from "@/types";
import { href as lhref, t } from "@/lib/i18n";
import { ConceptArt } from "../shared/ConceptArt";

const Wrap = ({ children, tone = "ivory", id }: { children: React.ReactNode; tone?: "ivory" | "stone" | "ink"; id?: string }) => (
  <section id={id} className={tone === "stone" ? "bg-stone/60" : tone === "ink" ? "bg-forest text-ivory" : "bg-ivory"}>
    <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">{children}</div>
  </section>
);
const Eyebrow = ({ children, ink }: { children: React.ReactNode; ink?: boolean }) => <p className={`tracking-eyebrow text-[11px] font-medium uppercase ${ink ? "text-gold" : "text-gold-ink"}`}>{children}</p>;
const Btn = ({ href, children, solid = true, ink }: { href: string; children: React.ReactNode; solid?: boolean; ink?: boolean }) => (
  <Link href={href} className={`inline-flex items-center gap-2 px-7 py-3.5 text-[13px] font-medium tracking-wide transition ${solid ? (ink ? "bg-gold text-forest hover:bg-soft-gold" : "bg-forest text-ivory hover:bg-gold") : ink ? "border border-ivory/50 text-ivory hover:border-gold hover:text-gold" : "border border-forest/40 text-forest hover:border-gold-ink hover:text-gold-ink"}`}>{children}</Link>
);

export function Home({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const x = (en: string, ar: string) => (L === "ar" ? ar : en);
  const findings = [
    { n: "01", href: "intelligence/digital-footprint", t: x("A strong digital base with no Arabic layer", "أساس رقمي قوي بلا طبقة عربية"), b: x("The root domain carries DR 43 and roughly 16K backlinks. Observed Meta advertising is Thai-first, with no Arabic observed.", "يحمل النطاق الجذري DR=43 ونحو 16 ألف رابط خلفي. وإعلانات ميتا المرصودة تعتمد التايلاندية أولاً دون رصد عربي.") },
    { n: "02", href: "intelligence/search-demand", t: x("Demand exists, but mostly in English and worldwide", "الطلب موجود، لكنه إنجليزي وعالمي في الغالب"), b: x("Thai property and ownership questions show large English ranges; direct Arabic demand in our sample is small. Search interest is not buyer intent.", "تُظهر أسئلة عقارات تايلاند والتملك نطاقات إنجليزية كبيرة؛ والطلب العربي المباشر صغير في العيّنة. اهتمام البحث ليس نية شراء.") },
    { n: "03", href: "opportunity/ownership", t: x("Legal clarity can reduce buyer hesitation", "الوضوح النظامي قد يقلل تردد المشتري"), b: x("49% is the foreign quota of a condominium building, not a share of a unit. A foreign buyer can hold 100% of an individual unit where quota is available.", "49% هي حصة الأجانب من المبنى وليست حصة من الوحدة. ويمكن للمشتري الأجنبي تملك 100% من الوحدة حيث تتوفر الحصة.") },
  ];
  const pillars = [
    [x("Demand Capture", "التقاط الطلب"), x("Search and SEO for people already looking.", "البحث وSEO لمن يبحث بالفعل.")],
    [x("Demand Creation", "صناعة الطلب"), x("Meta, video and editorial for people not yet searching.", "ميتا والفيديو والتحرير لمن لم يبحث بعد.")],
    [x("Investor Conversion", "تحويل المستثمر"), x("Arabic education, then a qualified private consultation.", "تثقيف عربي ثم استشارة خاصة مؤهَّلة.")],
    [x("Commercial Measurement", "القياس التجاري"), x("Judged on qualified pipeline, not clicks.", "يُحكم بخط الأعمال المؤهَّل لا بالنقرات.")],
  ];
  return (
    <>
      <section className="bg-stone/50">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Eyebrow>{x("Confidential strategic briefing · Prepared for Singha Estate", "إحاطة استراتيجية سرية · أُعدّت من أجل سينغا إستيت")}</Eyebrow>
            <h1 className="font-display mt-6 text-5xl md:text-6xl lg:text-7xl">{x("Unlocking the GCC luxury real estate opportunity", "فتح فرصة العقار الفاخر في الخليج")}</h1>
            <p className="mt-8 max-w-xl text-lg text-forest/80">{x("A framework to connect Singha Estate's residential portfolio with qualified Gulf investors through native Arabic communication, market intelligence, legal education and measurable acquisition.", "إطار لربط محفظة سينغا إستيت السكنية بالمستثمرين الخليجيين المؤهَّلين عبر تواصل عربي أصيل وذكاء السوق والتثقيف النظامي واستقطاب قابل للقياس.")}</p>
            <div className="mt-10 flex flex-wrap gap-3"><Btn href={lhref(L, "opportunity")}>{x("Explore the opportunity", "اكتشف الفرصة")}</Btn><Btn href={lhref(L, "intelligence")} solid={false}>{x("View the research", "اطّلع على البحث")}</Btn></div>
          </div>
          <ConceptArt variant={1} locale={L} className="aspect-[4/5] w-full" />
        </div>
      </section>

      <Wrap>
        <Eyebrow>{x("Three principal findings", "ثلاث نتائج رئيسية")}</Eyebrow>
        <div className="mt-10 grid gap-x-12 gap-y-12 border-t border-forest/15 pt-10 md:grid-cols-3">
          {findings.map((f) => (
            <article key={f.n}>
              <p className="font-display text-3xl text-gold-ink">{f.n}</p>
              <h2 className="font-display mt-4 text-2xl">{f.t}</h2>
              <p className="mt-3 text-[15px] text-forest/75">{f.b}</p>
              <Link href={lhref(L, f.href)} className="mt-5 inline-flex items-center gap-1.5 text-sm text-gold-ink underline-offset-4 hover:underline">{t(L, "common.viewAnalysis")} <ArrowRight size={14} aria-hidden className="rtl:rotate-180" /></Link>
            </article>
          ))}
        </div>
      </Wrap>

      <Wrap tone="stone">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div><Eyebrow>{x("GCC market opportunity", "فرصة أسواق الخليج")}</Eyebrow><h2 className="font-display mt-4 text-4xl md:text-5xl">{x("Why the Gulf, and why Thailand", "لماذا الخليج، ولماذا تايلاند")}</h2></div>
          <div className="space-y-5 text-[17px] text-forest/80">
            <p>{x("Gulf investors already buy property abroad, and Dubai dominates that attention. Thailand has to create demand as well as capture it, because few Arabic buyers search for it directly.", "يشتري المستثمرون الخليجيون عقارات في الخارج بالفعل، وتهيمن دبي على هذا الاهتمام. وعلى تايلاند أن تصنع الطلب إلى جانب التقاطه، فقليل من المشترين العرب يبحثون عنها مباشرة.")}</p>
            <p className="text-sm text-forest/60">{x("A hypothesis supported by research, not a confirmed fact. Our market sample covers five locations, not the whole GCC, and search demand is not the same as high-net-worth demand.", "فرضية مدعومة بالبحث وليست حقيقة مؤكدة. تغطي عيّنتنا خمسة مواقع لا الخليج كاملاً، والطلب البحثي لا يعادل طلب أصحاب الثروات.")}</p>
            <Link href={lhref(L, "intelligence/gcc-market")} className="inline-flex items-center gap-1.5 text-sm text-gold-ink hover:underline">{x("GCC market research", "بحث أسواق الخليج")} <ArrowRight size={14} aria-hidden className="rtl:rotate-180" /></Link>
          </div>
        </div>
      </Wrap>

      <Wrap>
        <Eyebrow>{x("Proposed international growth framework", "إطار النمو الدولي المقترح")}</Eyebrow>
        <h2 className="font-display mt-4 max-w-3xl text-4xl md:text-5xl">{x("Four pillars, judged on qualified pipeline", "أربع ركائز يُحكم عليها بخط الأعمال المؤهَّل")}</h2>
        <ol className="mt-12 grid gap-px border border-forest/15 bg-forest/15 md:grid-cols-4">
          {pillars.map(([a, b], i) => (<li key={i} className="bg-ivory p-7"><p className="num text-sm text-gold-ink">0{i + 1}</p><h3 className="font-display mt-3 text-xl">{a}</h3><p className="mt-2 text-sm text-forest/70">{b}</p></li>))}
        </ol>
        <div className="mt-8"><Btn href={lhref(L, "strategy")} solid={false}>{x("See the strategy", "اطّلع على الاستراتيجية")}</Btn></div>
      </Wrap>

      <Wrap tone="ink">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ConceptArt variant={2} locale={L} className="aspect-[4/3]" />
          <div>
            <Eyebrow ink>{x("Arabic investor landing-page preview", "معاينة صفحة المستثمر العربي")}</Eyebrow>
            <h2 className="font-display mt-4 text-4xl md:text-5xl" dir="rtl" lang="ar">امتلك عنوانك في قلب بانكوك</h2>
            <p className="mt-5 max-w-lg text-ivory/80">{x("See the page a Gulf buyer would meet, written natively in Arabic, then switch to the management view for the reasoning behind every section.", "شاهد الصفحة التي سيراها المشتري الخليجي بعربية أصيلة، ثم انتقل إلى عرض الإدارة لمعرفة مبررات كل قسم.")}</p>
            <div className="mt-8"><Btn href={lhref("ar", "investor-experience")} ink>{x("Open the investor demo", "افتح عرض المستثمر")}</Btn></div>
          </div>
        </div>
      </Wrap>

      <Wrap>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div><Eyebrow>{x("Professional positioning", "التموضع المهني")}</Eyebrow><h2 className="font-display mt-4 text-4xl">Wadhah Belhassen</h2><p className="mt-2 text-gold-ink">{x("International Digital Growth Partner · Arabic Market Asia", "شريك نمو رقمي دولي · Arabic Market Asia")}</p></div>
          <div className="text-[17px] text-forest/80"><p>{x("GCC market intelligence, native Arabic communication, Google Ads, Meta Ads, SEO and GEO, conversion architecture and commercial measurement, working alongside the existing Singha Estate team.", "ذكاء أسواق الخليج، والتواصل العربي الأصيل، وGoogle Ads وMeta Ads وSEO وGEO، وهندسة التحويل والقياس التجاري، بالتعاون مع فريق سينغا إستيت القائم.")}</p>
            <Link href={lhref(L, "about")} className="mt-5 inline-flex items-center gap-1.5 text-sm text-gold-ink hover:underline">{t(L, "nav.about")} <ArrowRight size={14} aria-hidden className="rtl:rotate-180" /></Link></div>
        </div>
      </Wrap>

      <Wrap tone="stone">
        <div className="text-center">
          <h2 className="font-display mx-auto max-w-3xl text-4xl md:text-5xl">{x("Discuss the strategic partnership", "ناقش إطار الشراكة الاستراتيجية")}</h2>
          <p className="mx-auto mt-5 max-w-xl text-forest/70">{x("A measurable pilot that complements your team. Commercial terms follow discovery and legal approval.", "تجربة قابلة للقياس تكمّل فريقكم. والشروط التجارية بعد الاستكشاف والموافقة القانونية.")}</p>
          <div className="mt-8"><Btn href={lhref(L, "partnership")}>{t(L, "nav.cta")}</Btn></div>
        </div>
      </Wrap>
    </>
  );
}
