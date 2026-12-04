import Link from "next/link";
import type { Ctx } from "@/types";
import { buyingSteps } from "@/content/legal-steps";
import { ConceptArt } from "../shared/ConceptArt";
import { SourceLink } from "../shared/SourceLink";
import { QuotaIllustration } from "../interactive/QuotaIllustration";
import { LegalTimeline } from "../interactive/LegalTimeline";
import { DemoForm } from "../interactive/DemoForm";
import * as S from "./Sections";

const ar: Ctx = { locale: "ar", bilingual: false };
const I = (s: string) => `/ar/investor-experience/${s}`;

interface Note { en: string; why: string; motive: string; goal: string; source: string; links: [string, string][] }
const NOTES: Record<string, Note> = {
  hero: { en: "“Own your address in the heart of Bangkok.” Discover a refined residential experience, with clear guidance on property ownership and the buying process.", why: "Opens on aspiration and a place, not on legal caveats; the legal clarity follows immediately below.", motive: "Prestige, a second base abroad, diversification.", goal: "Earn the next scroll and a private consultation request.", source: "Meta (demand creation) and branded/ownership search (demand capture).", links: [["Creative concepts", "/en/intelligence/meta-ads"], ["Conversion strategy", "/en/strategy/conversion"]] },
  property: { en: "THE EXTRO, a condominium reference in Phayathai–Rangnam. Specifications, availability and prices appear only once Singha Estate approves them.", why: "A single named reference gives the page a concrete subject without inventing facts.", motive: "Needs something specific to picture before asking questions.", goal: "Anchor interest in one project; confirm real assets before launch.", source: "Meta video, retargeting.", links: [["Properties research", "/en/intelligence/residential-portfolio"], ["Product-market fit", "/en/opportunity/product-market-fit"]] },
  location: { en: "Phayathai sits in central Bangkok and is served by public transport; details to be verified with the developer.", why: "Location is the first practical question for an overseas buyer.", motive: "Convenience, connectivity, urban lifestyle.", goal: "Reduce uncertainty; support later consultation.", source: "Search (location and area queries).", links: [["GCC audience", "/en/opportunity/gcc-audience"]] },
  ownership: { en: "Full individual ownership: in a condominium a foreign buyer can hold 100% of the unit where foreign quota is available. Availability at any project is not yet confirmed.", why: "The 49% / 100% confusion is a likely source of hesitation, so we state the 100% unit fact first.", motive: "Security of title, control, clarity.", goal: "Remove a barrier before the first sales conversation.", source: "Search: “can foreigners own property in Thailand”.", links: [["Ownership analysis", "/en/opportunity/ownership"], ["Search demand", "/en/intelligence/search-demand"]] },
  quota: { en: "The 49% quota applies to the building's total saleable area, not to a share of your unit. This is not partial ownership of a unit.", why: "Stops the most common misreading and builds trust through plain explanation.", motive: "Fear of hidden limits.", goal: "Credibility; lead quality through education.", source: "Search and editorial content.", links: [["Foreign quota analysis", "/en/opportunity/ownership"], ["Evidence", "/en/evidence"]] },
  guide: { en: "Foreign ownership guide with links to the official Thai sources.", why: "Official-source links signal that nothing is being oversold.", motive: "Want to verify independently before trusting a seller.", goal: "Trust and return visits; feeds retargeting audiences.", source: "SEO, email follow-up.", links: [["Official sources", "/en/evidence"], ["Content strategy", "/en/strategy/content"]] },
  residence: { en: "Long-term residence (LTR) options. LTR is a separate programme with its own criteria; buying property alone does not grant it.", why: "Residence is often asked alongside ownership, and wrongly assumed to come with a purchase.", motive: "Mobility, family, optional residence.", goal: "Avoid misleading promises; qualify genuine interest.", source: "Search: LTR visa queries.", links: [["LTR research", "/en/opportunity/ltr-visa"], ["2025 updates", "/en/investor-experience/guides/ltr-2025-updates"]] },
  process: { en: "The buying process in nine steps, from choosing a property to receiving ownership documents.", why: "A clear sequence lowers the perceived risk of buying abroad.", motive: "Wants to know what happens, who is involved, and when money moves.", goal: "Move from curiosity to a consultation request.", source: "Retargeting, email.", links: [["Process analysis", "/en/opportunity/ownership"]] },
  faq: { en: "Investor FAQs answered cautiously, with no guarantees on availability, prices or returns.", why: "Handles objections in the buyer's language before a human conversation.", motive: "Quiet, private answers.", goal: "Pre-qualify and shorten the sales cycle.", source: "Search long-tail questions, GEO.", links: [["Content strategy", "/en/strategy/content"]] },
  consultation: { en: "Private consultation request. In this demonstration the form sends nothing.", why: "A low-pressure, private next step suits high-value buyers.", motive: "Discretion, a named person, an Arabic-speaking contact.", goal: "A qualified lead with source, stage and qualification recorded in the CRM.", source: "All channels converge here.", links: [["Tracking & CRM", "/en/strategy/tracking-crm"], ["Partnership terms", "/en/partnership"]] },
};

function Section({ id, view, tone = "ivory", children }: { id: string; view: string; tone?: "ivory" | "stone"; children: React.ReactNode }) {
  const n = NOTES[id];
  return (
    <section id={id} className={tone === "stone" ? "bg-stone/60" : "bg-ivory"}>
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
        {children}
        {view === "management" && n && (
          <details className="mt-10 border border-gold/60 bg-white text-start" dir="ltr" lang="en">
            <summary className="cursor-pointer px-5 py-3 text-sm font-medium text-gold-ink">Management note · {id}</summary>
            <dl className="grid gap-3 px-5 pb-5 text-sm md:grid-cols-2">
              {([["English translation", n.en], ["Why this message", n.why], ["Investor motivation", n.motive], ["Business / conversion objective", n.goal], ["Proposed acquisition source", n.source]] as const).map(([k, v]) => (<div key={k}><dt className="tracking-eyebrow text-[10px] font-semibold uppercase text-gold-ink">{k}</dt><dd className="mt-1 text-forest/85">{v}</dd></div>))}
              <div><dt className="tracking-eyebrow text-[10px] font-semibold uppercase text-gold-ink">Related internal pages</dt><dd className="mt-1 flex flex-wrap gap-x-4">{n.links.map(([l, h]) => <Link key={h} href={h} className="underline underline-offset-4">{l}</Link>)}</dd></div>
            </dl>
          </details>
        )}
      </div>
    </section>
  );
}
const H = ({ children }: { children: React.ReactNode }) => <h2 className="font-display text-4xl md:text-5xl">{children}</h2>;
const P = ({ children }: { children: React.ReactNode }) => <p className="mt-6 max-w-2xl text-[18px] leading-8 text-forest/80">{children}</p>;
const Btn = ({ href, children, solid = true }: { href: string; children: React.ReactNode; solid?: boolean }) => (<a href={href} className={`inline-flex px-8 py-4 text-[15px] font-medium transition ${solid ? "bg-forest text-ivory hover:bg-gold" : "border border-forest/40 hover:border-gold-ink hover:text-gold-ink"}`}>{children}</a>);

const FAQ: [string, string][] = [
  ["هل يستطيع الأجنبي تملك شقة في تايلاند؟", "نعم، يتيح النظام تملك الوحدات في المباني السكنية المسجَّلة (الكوندومينيوم) للأجانب ضمن حصة إجمالية لا تتجاوز 49% من المساحة الإجمالية للمبنى. ويُتحقق من الحصة المتاحة قبل أي التزام."],
  ["هل 49% تعني أنني أملك نصف شقتي فقط؟", "لا. نسبة 49% تخص إجمالي مساحة المبنى المتاحة للأجانب، أما الوحدة نفسها فيمكن للمشتري الأجنبي تملكها بنسبة 100% عند توفر الحصة."],
  ["هل يمنحني شراء عقار إقامة في تايلاند؟", "لا. شراء العقار وحده لا يمنح إقامة. وتخضع برامج الإقامة طويلة الأمد (LTR) لمعايير مستقلة تُراجَع من الجهة الرسمية قبل أي قرار."],
  ["ما الأسعار والوحدات المتاحة في THE EXTRO؟", "تُعرض الأسعار والمساحات والتوفر فقط بعد اعتمادها رسمياً من سينغا إستيت. هذه الصفحة عرض توضيحي ولا تتضمن بيانات تجارية."],
  ["هل هناك عوائد استثمارية مضمونة؟", "لا يُقدَّم أي ضمان لعوائد أو لارتفاع قيمة العقار. ويُنصح بمراجعة مستشار قانوني ومالي مستقل."],
  ["كيف أبدأ؟", "اطلب استشارة خاصة، وسيتواصل معك فريق مختص لتوضيح الخطوات الرسمية وفق المتاح."],
];

export function InvestorLanding({ view }: { view: "investor" | "management" }) {
  return (
    <div lang="ar" dir="rtl">
      <section className="relative isolate overflow-hidden bg-stone/50">
        <div id="hero" className="mx-auto max-w-[1200px] px-5 pb-16 pt-24 md:px-10 md:pb-24 md:pt-36">
          <p className="tracking-eyebrow text-xs text-gold-ink">سينغا إستيت · THE EXTRO</p>
          <h1 className="font-display mt-6 max-w-4xl text-5xl md:text-7xl">امتلك عنوانك في قلب بانكوك</h1>
          <p className="mt-8 max-w-2xl text-xl leading-9 text-forest/80">اكتشف تجربة سكنية راقية في قلب بانكوك، مع إرشادات واضحة حول التملك العقاري وإجراءات الشراء.</p>
          <div className="mt-10 flex flex-wrap gap-3"><Btn href="#property">استكشف المشروع</Btn><Btn href="#consultation" solid={false}>احجز استشارة خاصة</Btn></div>
          </div>
        <div className="mx-auto max-w-[1200px] px-5 pb-16 md:px-10"><ConceptArt variant={1} locale="ar" className="aspect-[16/8] w-full" /></div>
        {view === "management" && (<div className="mx-auto max-w-[1200px] px-5 pb-12 md:px-10"><Note id="hero" /></div>)}
      </section>

      <Section id="property" view={view}>
        <H>THE EXTRO: إقامة حضرية بروح المدينة</H>
        <P>شقق سكنية (كوندومينيوم) في منطقة فاياثاي–رانغنام وسط بانكوك، تجمع بين سهولة التنقل وإيقاع الحياة الحضرية.</P>
        <div className="mt-12 grid gap-4 md:grid-cols-3">{([1, 2, 3] as const).map((v) => <ConceptArt key={v} variant={v} locale="ar" className="aspect-[4/3]" />)}</div>
        <p className="mt-6 max-w-2xl text-sm text-forest/60">تُعرض المساحات والمرافق والأسعار والتوفر بعد اعتمادها من سينغا إستيت. لم تُذكر هنا أي مواصفات غير معتمدة.</p>
      </Section>

      <Section id="location" view={view} tone="stone">
        <H>موقع في قلب العاصمة</H>
        <P>تقع منطقة فاياثاي في وسط بانكوك وتخدمها شبكات النقل العام، وتُراجَع التفاصيل مع المطوّر قبل اعتمادها.</P>
        <p className="mt-6"><SourceLink href="https://www.google.com/maps/search/?api=1&query=THE+EXTRO+Phayathai+Rangnam" locale="ar">ابحث عن THE EXTRO في خرائط جوجل</SourceLink></p>
      </Section>

      <Section id="ownership" view={view}>
        <H>ملكية فردية كاملة لوحدتك</H>
        <P>في الشقق السكنية يمكن للمشتري الأجنبي تملك وحدته بنسبة 100% عندما تتوفر حصة الأجانب في المشروع. ويُؤكَّد التوفر في كل مشروع قبل أي التزام.</P>
      </Section>

      <Section id="quota" view={view} tone="stone">
        <S.OwnershipHeadline ctx={ar} />
        <div className="mt-10"><QuotaIllustration locale="ar" /></div>
      </Section>

      <Section id="guide" view={view}>
        <H>دليل التملك للأجانب</H>
        <P>إرشادات مبسّطة مع روابط إلى المصادر الرسمية التايلاندية.</P>
        <ul className="mt-8 grid gap-px border border-forest/15 bg-forest/15 md:grid-cols-3">
          {[["التملك للأجانب", "guides/foreign-ownership"], ["حصة الملكية الأجنبية", "guides/foreign-quota"], ["التملك الحر والإيجار طويل الأمد", "guides/freehold-leasehold"]].map(([l, h]) => (<li key={h} className="bg-ivory"><Link href={I(h)} className="block p-6 text-lg hover:text-gold-ink">{l} ←</Link></li>))}
        </ul>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm"><SourceLink href="https://www.thailand.go.th/public/useful-information-detail/010_014" locale="ar">المصدر الحكومي الرسمي</SourceLink></p>
      </Section>

      <Section id="residence" view={view} tone="stone">
        <H>خيارات الإقامة طويلة الأمد</H>
        <P>برنامج LTR مسار مستقل بمعاييره الخاصة، وشراء العقار وحده لا يمنح الإقامة.</P>
        <div className="mt-8"><S.LTRCard ctx={ar} /></div>
        <p className="mt-6 flex flex-wrap gap-x-6 text-sm"><Link href={I("guides/ltr-visa")} className="underline underline-offset-4">دليل LTR</Link><Link href={I("guides/ltr-2025-updates")} className="underline underline-offset-4">تحديثات 2025</Link><SourceLink href="https://ltr.boi.go.th/" locale="ar">الموقع الرسمي لمجلس الاستثمار</SourceLink></p>
      </Section>

      <Section id="process" view={view}>
        <H>إجراءات الشراء خطوة بخطوة</H>
        <div className="mt-10 px-9"><LegalTimeline steps={buyingSteps} ctx={ar} /></div>
      </Section>

      <Section id="faq" view={view} tone="stone">
        <H>أسئلة المستثمرين الشائعة</H>
        <div className="mt-8 divide-y divide-forest/15 border-y border-forest/15">
          {FAQ.map(([q, a]) => (<details key={q} className="group py-5"><summary className="cursor-pointer text-lg font-medium">{q}</summary><p className="mt-3 max-w-3xl text-forest/80">{a}</p></details>))}
        </div>
      </Section>

      <Section id="consultation" view={view}>
        <H>استشارة خاصة</H>
        <P>اترك بياناتك وسيتواصل معك فريق ناطق بالعربية. معلوماتك تبقى سرية.</P>
        <div className="mt-8 max-w-2xl"><DemoForm ctx={ar} /></div>
        <p className="mt-10 max-w-3xl text-xs text-forest/60">محتوى تعليمي عام وليس استشارة قانونية أو ضريبية أو مالية. صفحة توضيحية مستقلة، وليست موقعاً رسمياً لسينغا إستيت.</p>
      </Section>
    </div>
  );
}

function Note({ id }: { id: string }) {
  const n = NOTES[id];
  return (
    <details className="border border-gold/60 bg-white" dir="ltr" lang="en">
      <summary className="cursor-pointer px-5 py-3 text-sm font-medium text-gold-ink">Management note · {id}</summary>
      <dl className="grid gap-3 px-5 pb-5 text-sm md:grid-cols-2">
        {([["English translation", n.en], ["Why this message", n.why], ["Investor motivation", n.motive], ["Business / conversion objective", n.goal], ["Proposed acquisition source", n.source]] as const).map(([k, v]) => (<div key={k}><dt className="tracking-eyebrow text-[10px] font-semibold uppercase text-gold-ink">{k}</dt><dd className="mt-1">{v}</dd></div>))}
        <div><dt className="tracking-eyebrow text-[10px] font-semibold uppercase text-gold-ink">Related internal pages</dt><dd className="mt-1 flex flex-wrap gap-x-4">{n.links.map(([l, h]) => <Link key={h} href={h} className="underline underline-offset-4">{l}</Link>)}</dd></div>
      </dl>
    </details>
  );
}
