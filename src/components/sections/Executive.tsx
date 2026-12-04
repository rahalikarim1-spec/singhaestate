import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Ctx } from "@/types";
import { href as lhref } from "@/lib/i18n";
import { data } from "@/lib/data";
import { researchManifest } from "@/lib/data/research";

const Arrow = () => <ArrowRight size={14} aria-hidden className="rtl:rotate-180" />;
const Lbl = ({ children }: { children: React.ReactNode }) => <dt className="tracking-eyebrow text-[10px] font-semibold uppercase text-gold-ink">{children}</dt>;

export function ResearchOverview({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale; const x = (en: string, ar: string) => (L === "ar" ? ar : en);
  const cats = [
    { href: "intelligence/digital-footprint", ev: "EV-001 · EV-008", title: x("Digital Performance", "الأداء الرقمي"),
      finding: x("The root domain shows DR 43, about 16K backlinks and 2.9K linking websites (Ahrefs, third-party estimate). Estimated monthly visits of 14.7K are all-channel, not organic.", "يُظهر النطاق الجذري DR=43 ونحو 16 ألف رابط خلفي و2.9 ألف موقع مُحيل (Ahrefs، تقدير طرف ثالث). والزيارات الشهرية المقدَّرة 14.7 ألفاً لكل القنوات وليست عضوية."),
      impl: x("There is authority to build on, but no evidence yet of an Arabic search presence.", "هناك سلطة يمكن البناء عليها، لكن لا دليل بعد على حضور بحثي عربي."),
      action: x("Audit technical SEO and plan an Arabic hub on the existing domain.", "تدقيق SEO التقني وتخطيط مركز عربي على النطاق القائم.") },
    { href: "intelligence/search-demand", ev: "EV-002 · EV-003", title: x("Market Demand", "الطلب في السوق"),
      finding: x("The keyword dataset holds 134 records (87 worldwide, 47 GCC). English ranges are large; direct Arabic demand in the sample is small. Ranges are not exact volumes.", "تضم بيانات الكلمات 134 سجلاً (87 عالمياً و47 خليجياً). النطاقات الإنجليزية كبيرة؛ والطلب العربي المباشر في العيّنة صغير. والنطاقات ليست أحجاماً دقيقة."),
      impl: x("Capture existing questions about ownership; create demand where search is thin.", "التقاط أسئلة التملك القائمة، وصناعة الطلب حيث يقل البحث."),
      action: x("Build Arabic ownership and residency content; validate with SEMrush and Planner data.", "بناء محتوى عربي عن التملك والإقامة، والتحقق ببيانات SEMrush ومخطط الكلمات.") },
    { href: "intelligence/meta-ads", ev: "EV-004 · EV-005 · EV-006", title: x("Advertising Intelligence", "ذكاء الإعلانات"),
      finding: x("110 active Meta results were observed, Thai-first, with no Arabic observed. 64 Google creatives are reported and still need classification. Results are not unique creatives, and creatives are not campaigns.", "رُصدت 110 نتائج نشطة في ميتا بالتايلاندية أولاً دون رصد عربي. وأُبلغ عن 64 إعلاناً في جوجل لم تُصنَّف بعد. النتائج ليست إعلانات فريدة، والإعلانات ليست حملات."),
      impl: x("Targeting, spend and performance are unknown, so no competitive claim is made.", "الاستهداف والإنفاق والأداء غير معروفة، لذلك لا يُقدَّم ادعاء تنافسي."),
      action: x("Test Arabic creative concepts in a controlled pilot.", "اختبار مفاهيم إبداعية عربية في تجربة مضبوطة.") },
    { href: "intelligence/competitors", ev: "EV-013", title: x("Competitive Landscape", "المشهد التنافسي"),
      finding: x("Regional developers are compared on positioning only. Dimensions without evidence read “Not yet assessed”; no rankings or scores are given.", "تُقارَن الجهات المطوّرة الإقليمية في التموضع فقط. والأبعاد بلا أدلة تُعرض بعبارة «لم تُقيَّم بعد»، دون تصنيفات أو درجات."),
      impl: x("Differentiation will rest on Arabic clarity and legal education, not on claims about rivals.", "سيقوم التمايز على الوضوح العربي والتثقيف النظامي لا على ادعاءات عن المنافسين."),
      action: x("Complete the benchmark with sourced observations.", "استكمال المقارنة بملاحظات موثّقة المصدر.") },
  ];
  const man = researchManifest();
  const missing = man.expected.filter((e) => !e.present);
  return (
    <div className="grid gap-16">
      <div className="grid gap-px border border-forest/15 bg-forest/15 md:grid-cols-2">
        {cats.map((c) => (
          <article key={c.title} className="bg-ivory p-8 md:p-10">
            <h2 className="font-display text-3xl">{c.title}</h2>
            <dl className="mt-6 grid gap-5 text-[15px]">
              <div><Lbl>{x("Key finding", "النتيجة الرئيسية")}</Lbl><dd className="mt-1">{c.finding}</dd></div>
              <div><Lbl>{x("Business implication", "الأثر التجاري")}</Lbl><dd className="mt-1">{c.impl}</dd></div>
              <div><Lbl>{x("Evidence", "الدليل")}</Lbl><dd className="mt-1 text-forest/70"><Link href={`${lhref(L, "evidence")}`} className="underline underline-offset-4">{c.ev}</Link></dd></div>
              <div><Lbl>{x("Recommended action", "الإجراء الموصى به")}</Lbl><dd className="mt-1">{c.action}</dd></div>
            </dl>
            <Link href={lhref(L, c.href)} className="mt-6 inline-flex items-center gap-1.5 text-sm text-gold-ink hover:underline">{x("Detailed analysis", "التحليل التفصيلي")} <Arrow /></Link>
          </article>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-forest/15 py-6">
        <p className="max-w-2xl">{x("The complete Keyword Explorer, with filters, clusters and charts, is on the Search Demand page.", "مستكشف الكلمات المفتاحية الكامل، بمرشحاته وعناقيده ومخططاته، في صفحة الطلب البحثي.")}</p>
        <Link href={lhref(L, "intelligence/search-demand")} className="bg-forest px-6 py-3 text-[13px] text-ivory hover:bg-gold">{x("Open Keyword Explorer", "افتح مستكشف الكلمات")}</Link>
      </div>
      <section aria-labelledby="validation">
        <h2 id="validation" className="font-display text-2xl">{x("Validation status", "حالة التحقق")}</h2>
        <p className="mt-2 max-w-3xl text-sm text-forest/70">{x("What is still missing. Nothing below has been estimated or filled in.", "ما لا يزال ناقصاً. لم يُقدَّر أو يُملأ شيء مما يلي.")}</p>
        <ul className="mt-4 grid gap-2 text-[15px] md:grid-cols-2">
          <li className="border-s-2 border-gold ps-4">{x("SEMrush: no exports supplied, module awaiting source.", "SEMrush: لا ملفات مُقدَّمة، والوحدة بانتظار المصدر.")}</li>
          <li className="border-s-2 border-gold ps-4">{x("Original ~500-row keyword export missing; the 134-row dataset is a partial transcription.", "ملف الكلمات الأصلي (~500 صف) مفقود؛ ومجموعة 134 صفاً نسخة جزئية.")}</li>
          <li className="border-s-2 border-gold ps-4">{x(`${missing.length} of ${man.expected.length} expected research files not present in the repository.`, `${missing.length} من ${man.expected.length} ملفات بحث متوقعة غير موجودة في المستودع.`)}</li>
          <li className="border-s-2 border-gold ps-4">{x("Country-level GCC profile fields are pending for all six proposed markets.", "حقول الملف القُطري للأسواق الستة المقترحة قيد الانتظار.")}</li>
        </ul>
        <p className="mt-3 text-sm"><Link href={lhref(L, "evidence")} className="text-gold-ink underline underline-offset-4">{x("Evidence library", "مكتبة الأدلة")}</Link> · <Link href={lhref(L, "methodology")} className="text-gold-ink underline underline-offset-4">{x("Methodology", "المنهجية")}</Link></p>
      </section>
      <details className="border border-forest/15 p-5">
        <summary className="cursor-pointer font-medium">{x("Method and limits", "المنهج وحدوده")}</summary>
        <p className="mt-3 max-w-3xl text-sm text-forest/75">{x("Figures are third-party estimates or user observations with a stated date and scope. Worldwide is not GCC; a five-location sample is not the whole GCC; search demand is not high-net-worth demand. Each record carries a verification status in the evidence library.", "الأرقام تقديرات طرف ثالث أو ملاحظات مستخدم بتاريخ ونطاق محددين. العالمي ليس الخليجي؛ وعيّنة خمسة مواقع ليست الخليج كاملاً؛ والطلب البحثي ليس طلب أصحاب الثروات. ولكل سجل حالة تحقق في مكتبة الأدلة.")}</p>
      </details>
      <p className="hidden">{data.evidence.length}</p>
    </div>
  );
}

export function OpportunityOverview({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale; const x = (en: string, ar: string) => (L === "ar" ? ar : en);
  const q = [
    { t: x("Who is the potential buyer?", "من هو المشتري المحتمل؟"), b: x("Six hypotheses, not confirmed segments: Gulf investors diversifying abroad, lifestyle and second-home buyers, and families exploring residence options. They need validation against real consultation data.", "ست فرضيات لا شرائح مؤكدة: مستثمرون خليجيون ينوّعون في الخارج، ومشترو أسلوب الحياة والمسكن الثاني، وعائلات تستكشف خيارات الإقامة. وتحتاج إلى تحقق ببيانات استشارات فعلية."), h: "opportunity/buyer-personas" },
    { t: x("Why Thailand?", "لماذا تايلاند؟"), b: x("Freehold condominium ownership is open to foreigners within the quota, and Bangkok combines lifestyle, services and connectivity. Interest in Thailand is a hypothesis to test, since Dubai dominates Gulf attention.", "يتاح تملك الشقق حراً للأجانب ضمن الحصة، وتجمع بانكوك بين أسلوب الحياة والخدمات والربط. والاهتمام بتايلاند فرضية للاختبار، إذ تهيمن دبي على الاهتمام الخليجي."), h: "opportunity/ownership" },
    { t: x("Why Singha Estate?", "لماذا سينغا إستيت؟"), b: x("An established residential portfolio and a strong domain, but no observed Arabic communication. Availability of foreign quota at any project is unknown and must be confirmed.", "محفظة سكنية راسخة ونطاق قوي، لكن دون تواصل عربي مرصود. وتوفر حصة الأجانب في أي مشروع غير معروف ويلزم تأكيده."), h: "opportunity/product-market-fit" },
    { t: x("What barriers must be addressed?", "ما العوائق التي يجب معالجتها؟"), b: x("Language, legal uncertainty about quota and residence, trust at a distance, and the absence of an Arabic-speaking sales path. Property purchase alone does not grant LTR residence.", "اللغة، وعدم اليقين النظامي بشأن الحصة والإقامة، والثقة عن بُعد، وغياب مسار بيع ناطق بالعربية. وشراء العقار وحده لا يمنح إقامة LTR."), h: "opportunity/ltr-visa" },
  ];
  return (
    <div className="grid gap-px border border-forest/15 bg-forest/15 md:grid-cols-2">
      {q.map((i) => (<article key={i.t} className="bg-ivory p-8 md:p-10"><h2 className="font-display text-3xl">{i.t}</h2><p className="mt-4 text-[16px] text-forest/80">{i.b}</p>
        <Link href={lhref(L, i.h)} className="mt-5 inline-flex items-center gap-1.5 text-sm text-gold-ink hover:underline">{x("Read more", "اقرأ المزيد")} <Arrow /></Link></article>))}
    </div>
  );
}

export function StrategyPillars({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale; const x = (en: string, ar: string) => (L === "ar" ? ar : en);
  const p = [
    { t: x("Demand Capture", "التقاط الطلب"), b: x("Search, SEO and GEO for people already asking about Thai property, ownership and residence.", "البحث وSEO وGEO لمن يسأل بالفعل عن العقار التايلاندي والتملك والإقامة."), h: "strategy/demand-capture" },
    { t: x("Demand Creation", "صناعة الطلب"), b: x("Meta, video and editorial to reach Gulf investors who are not yet searching.", "ميتا والفيديو والتحرير للوصول إلى مستثمرين خليجيين لم يبحثوا بعد."), h: "strategy/paid-media" },
    { t: x("Investor Conversion", "تحويل المستثمر"), b: x("A native Arabic hub, legal education and a qualified private consultation.", "مركز عربي أصيل وتثقيف نظامي واستشارة خاصة مؤهَّلة."), h: "strategy/acquisition" },
    { t: x("Commercial Measurement", "القياس التجاري"), b: x("GA4, GTM and CRM stages, judged on qualified pipeline and attributed sales, never on clicks.", "GA4 وGTM ومراحل CRM، ويُحكم بخط الأعمال المؤهَّل والمبيعات المنسوبة لا بالنقرات."), h: "strategy/tracking-crm" },
  ];
  return (
    <div className="grid gap-px border border-forest/15 bg-forest/15 md:grid-cols-2">
      {p.map((i, n) => (<article key={i.t} className="bg-ivory p-8 md:p-10"><p className="num text-sm text-gold-ink">0{n + 1}</p><h2 className="font-display mt-2 text-3xl">{i.t}</h2><p className="mt-3 text-forest/80">{i.b}</p>
        <Link href={lhref(L, i.h)} className="mt-5 inline-flex items-center gap-1.5 text-sm text-gold-ink hover:underline">{x("Detail", "التفاصيل")} <Arrow /></Link></article>))}
    </div>
  );
}
