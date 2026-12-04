import { B, type PageDef } from "./types";

const I = "intelligence";
export const intelligencePages: PageDef[] = [
  {
    slug: I, section: "intelligence",
    title: B("Market Intelligence", "ذكاء السوق والتحليل"),
    summary: B("What we know, how we know it, and what it means for a GCC initiative — every finding is tied to a source record and a verification status.", "ما نعرفه، وكيف عرفناه، وماذا يعني لمبادرة في أسواق الخليج — وكل نتيجة مرتبطة بسجل مصدر وحالة تحقق."),
    eyebrow: B("Intelligence", "البيانات والتحليل"),
    blocks: [
      { type: "callout", tone: "note", title: B("How to read this section", "كيف تقرأ هذا القسم"), text: B("Each analysis separates evidence, observation, interpretation and limitation. Third-party estimates and consultant-provided observations are labelled as such and are never presented as Singha Estate's internal performance.", "يفصل كل تحليل بين الدليل والملاحظة والتفسير والقيود. وتُوسَم تقديرات الأطراف الثالثة وملاحظات المستشار بوضوح، ولا تُعرض أبداً بوصفها أداءً داخلياً لسينغا إستيت.") },
      { type: "children" },
      { type: "findings", title: B("Executive findings", "النتائج التنفيذية"), ids: ["F-01", "F-02", "F-03", "F-04"] },
    ],
    related: { strategies: ["strategy/acquisition"], evidence: ["EV-001", "EV-002", "EV-004"] }, next: "opportunity",
  },
  {
    slug: `${I}/company`, section: "intelligence",
    title: B("Company Intelligence", "نبذة استخبارية عن الشركة"),
    summary: B("Singha Estate's business structure and where an international acquisition layer could fit.", "هيكل أعمال سينغا إستيت وأين يمكن أن تندرج طبقة الاستقطاب الدولي."),
    blocks: [
      { type: "lead", text: B("Singha Estate Public Company Limited is listed in Thailand under the stock symbol S, with four business divisions. The audience knows the company; this page focuses on commercial context rather than corporate history.", "سينغا إستيت (شركة مساهمة عامة محدودة) مدرجة في تايلاند تحت الرمز S، ولها أربعة قطاعات أعمال. الجمهور يعرف الشركة؛ لذا تركز هذه الصفحة على السياق التجاري لا على التاريخ المؤسسي.") },
      { type: "component", name: "CompanyDivisions" },
      { type: "callout", tone: "note", title: B("Engagement context", "سياق التعاون"), text: B("This is an inbound opportunity at discovery-meeting stage. No contract, budget, or system access exists. The proposal complements — and does not criticise — Singha Estate's existing marketing team.", "هذه فرصة واردة في مرحلة الاجتماع الاستكشافي. لا يوجد عقد ولا ميزانية ولا وصول إلى الأنظمة. ويكمّل المقترح فريق التسويق القائم في سينغا إستيت ولا ينتقده.") },
      { type: "component", name: "CompanyReferences" },
    ],
    related: { content: ["intelligence/financial-performance", "intelligence/residential-portfolio"], strategies: ["strategy/acquisition"], evidence: ["EV-012"] }, next: "intelligence/financial-performance",
  },
  {
    slug: `${I}/financial-performance`, section: "intelligence",
    title: B("Financial Performance", "الأداء المالي"),
    summary: B("Preliminary group and residential revenue history, with explicit period labelling and reconciliation status.", "سجل أولي لإيرادات المجموعة والقطاع السكني مع توسيم صريح للفترات وحالة المطابقة."),
    blocks: [
      { type: "callout", tone: "warn", title: B("Preliminary figures", "أرقام أولية"), text: B("Values were collected during preliminary research and must be reconciled with audited statements and investor presentations before being marked verified. Annual, half-year and quarterly data are never mixed.", "جُمعت القيم أثناء بحث أولي، ويجب مطابقتها مع القوائم المدققة وعروض المستثمرين قبل اعتبارها مُتحقَّقاً منها. ولا تُخلط البيانات السنوية والنصفية والفصلية.") },
      { type: "component", name: "FinancialCharts" },
      { type: "text", title: B("Commercial implication", "الأثر التجاري"), body: [B("Residential revenue appears more volatile than group revenue. That makes additional demand sources strategically relevant — but the internal reason for the GCC initiative is not known, and the decline is not presented as its cause.", "تبدو إيرادات القطاع السكني أكثر تقلباً من إيرادات المجموعة، ما يجعل مصادر الطلب الإضافية ذات صلة استراتيجية؛ لكن السبب الداخلي لمبادرة الخليج غير معروف، ولا يُعرض التراجع بوصفه سببها.")] },
      { type: "findings", ids: ["F-10"] },
    ],
    related: { content: ["intelligence/residential-portfolio", "opportunity/international-expansion"], strategies: ["strategy/forecast"], evidence: ["EV-009", "EV-010"] }, next: "intelligence/residential-portfolio",
  },
  {
    slug: `${I}/residential-portfolio`, section: "intelligence",
    title: B("Residential Portfolio", "المحفظة السكنية"),
    summary: B("Fourteen historical portfolio references, grouped by category, with dated research percentages kept separate from current inventory.", "أربعة عشر مرجعاً تاريخياً للمحفظة مصنفة حسب الفئة، مع إبقاء النسب البحثية المؤرخة منفصلة عن المخزون الحالي."),
    blocks: [
      { type: "callout", tone: "warn", title: B("Historical, not current", "تاريخي وليس حالياً"), text: B("Sold percentages and project values are H1 2026 research references. They are not current inventory, availability, prices, yields or completion dates — none of which are shown.", "نسب المبيعات وقيم المشاريع مراجع بحثية للنصف الأول من 2026. وليست المخزون الحالي أو التوفر أو الأسعار أو العوائد أو مواعيد الإنجاز، وهي غير معروضة جميعها.") },
      { type: "component", name: "PortfolioGrid" },
      { type: "findings", ids: ["F-12"] },
    ],
    related: { content: ["investor-experience/properties/the-extro", "opportunity/product-market-fit"], strategies: ["strategy/roadmap"], evidence: ["EV-011"] }, next: "investor-experience/properties/the-extro",
  },
  {
    slug: `${I}/digital-footprint`, section: "intelligence",
    title: B("Digital Footprint (Ahrefs)", "البصمة الرقمية (Ahrefs)"),
    summary: B("Root-domain authority, backlinks and estimated visits for singhaestate.co.th, with the limits of root-domain estimates explained.", "سلطة النطاق الجذري والروابط الخلفية والزيارات المقدَّرة لـ singhaestate.co.th، مع شرح حدود تقديرات النطاق الجذري."),
    blocks: [
      { type: "component", name: "DigitalFootprint" },
      { type: "findings", ids: ["F-01", "F-14"] },
      { type: "component", name: "DigitalAssets" },
    ],
    related: { content: ["intelligence/technical-seo", "intelligence/search-demand"], strategies: ["strategy/seo-geo", "strategy/tracking-crm"], evidence: ["EV-001"] }, next: "intelligence/technical-seo",
  },
  {
    slug: `${I}/technical-seo`, section: "intelligence",
    title: B("Technical SEO & SEMrush", "التحسين التقني ومحركات البحث وSEMrush"),
    summary: B("A verification plan for rendering, indexability and international architecture — and a SEMrush module awaiting source exports.", "خطة تحقق من العرض وقابلية الفهرسة والبنية الدولية — ووحدة SEMrush بانتظار ملفات المصدر."),
    blocks: [
      { type: "callout", tone: "warn", text: B("Findings below are Pending Verification. No Google penalty is claimed and no intrusive security testing is proposed.", "النتائج أدناه قيد التحقق. لا يُزعم وجود عقوبة من جوجل ولا تُقترح اختبارات أمنية متطفلة.") },
      { type: "component", name: "TechnicalSeoTable" },
      { type: "findings", ids: ["F-09"] },
      { type: "component", name: "SemrushModule" },
    ],
    related: { content: ["intelligence/digital-footprint", "opportunity/international-expansion"], strategies: ["strategy/seo-geo", "strategy/content"], evidence: ["EV-007", "EV-008"] }, next: "strategy/seo-geo",
  },
  {
    slug: `${I}/search-demand`, section: "intelligence",
    title: B("Worldwide Search Demand", "الطلب البحثي العالمي"),
    summary: B("Google Keyword Planner ranges (1 December 2026) for property, luxury, investment and ownership intent — English and Arabic.", "نطاقات مخطط الكلمات الرئيسية في جوجل (1 ديسمبر 2026) لنوايا العقار والفخامة والاستثمار والتملك — بالإنجليزية والعربية."),
    blocks: [
      { type: "callout", tone: "warn", title: B("Source status", "حالة المصدر"), text: B("The original ~500-row export was not available in this workspace. The explorer contains a transcription of the rows quoted in the brief and is not a recount of the original file.", "لم يكن التصدير الأصلي (نحو 500 صف) متاحاً في هذه المساحة. ويحتوي المستكشف على نسخة مفرّغة من الصفوف الواردة في الموجز وليس إعادة عدّ للملف الأصلي.") },
      { type: "component", name: "KeywordExplorer", props: { scope: "ww" } },
      { type: "text", title: B("Reading ultra-luxury and Arabic gaps", "قراءة فجوات الفخامة الفائقة والعربية"), body: [B("Ultra-luxury-specific terms and many Arabic luxury or investment phrases returned no displayed data. That does not prove the absence of ultra-luxury buyers: wealthy buyers may search project or neighbourhood names, branded residences, or rely on broker referrals and private networks.", "غالباً ما عادت مصطلحات الفخامة الفائقة وكثير من العبارات العربية الفاخرة والاستثمارية دون بيانات معروضة. وهذا لا يثبت غياب مشترين من هذه الفئة؛ فقد يبحث الأثرياء بأسماء المشاريع أو الأحياء أو المساكن ذات العلامات، أو يعتمدون على الوسطاء والشبكات الخاصة."), B("Examples with no displayed data: عقارات فاخرة في تايلاند · الاستثمار العقاري في تايلاند · التملك في تايلاند للسعوديين · شراء عقار في تايلاند للخليجيين · فلل فاخرة في بانكوك.", "أمثلة بلا بيانات معروضة: عقارات فاخرة في تايلاند · الاستثمار العقاري في تايلاند · التملك في تايلاند للسعوديين · شراء عقار في تايلاند للخليجيين · فلل فاخرة في بانكوك.")] },
      { type: "findings", ids: ["F-03", "F-06", "F-07"] },
    ],
    related: { content: ["intelligence/gcc-market", "opportunity/gcc-audience"], strategies: ["strategy/demand-capture", "strategy/content"], evidence: ["EV-002"] }, next: "intelligence/gcc-market",
  },
  {
    slug: `${I}/gcc-market`, section: "intelligence",
    title: B("GCC Market Intelligence", "ذكاء أسواق الخليج"),
    summary: B("A five-location Keyword Planner sample (Bahrain + 4 more) and a market selector for the six proposed target markets.", "عيّنة من خمسة مواقع في مخطط الكلمات (البحرين + 4 أخرى) ومحدد أسواق للأسواق المستهدفة الستة المقترحة."),
    blocks: [
      { type: "callout", tone: "warn", title: B("This is a sample, not the GCC", "هذه عيّنة وليست الخليج كله"), text: B("Displayed locations: “Bahrain + 4 more”. The four additional locations are unconfirmed, so the data must not be described as the complete six-country GCC market.", "المواقع المعروضة: «البحرين + 4 أخرى». المواقع الأربعة الإضافية غير مؤكدة، فلا يجوز وصف البيانات بأنها سوق الخليج الست الكامل.") },
      { type: "component", name: "KeywordExplorer", props: { scope: "gcc" } },
      { type: "component", name: "GccInterpretation" },
      { type: "component", name: "MarketSelector" },
      { type: "findings", ids: ["F-04", "F-05"] },
    ],
    related: { content: ["opportunity/gcc-audience", "opportunity/buyer-personas"], strategies: ["strategy/acquisition", "strategy/demand-creation"], evidence: ["EV-003", "EV-M1"] }, next: "opportunity/gcc-audience",
  },
  {
    slug: `${I}/competitors`, section: "intelligence",
    title: B("Competitive Benchmarks", "المقارنات التنافسية"),
    summary: B("Developer and branded-residence benchmarks in Bangkok, with observed brand-search ranges and an evidence-only comparison matrix.", "مقارنات مطوّرين ومساكن ذات علامات في بانكوك، مع نطاقات بحث العلامات المرصودة ومصفوفة مقارنة قائمة على الأدلة فقط."),
    blocks: [
      { type: "component", name: "CompetitorMatrix" },
      { type: "findings", ids: ["F-11"] },
    ],
    related: { content: ["opportunity/product-market-fit", "investor-experience"], strategies: ["strategy/demand-capture"], evidence: ["EV-013"] }, next: "opportunity/product-market-fit",
  },
  {
    slug: `${I}/meta-ads`, section: "intelligence",
    title: B("Meta Ads Intelligence", "تحليل إعلانات ميتا"),
    summary: B("What the Meta Ads Library showed on 4 December 2026 — and the Arabic localisation opportunity it points to.", "ما أظهرته مكتبة إعلانات ميتا في 4 ديسمبر 2026 — وفرصة التوطين العربي التي تشير إليها."),
    blocks: [
      { type: "component", name: "MetaOverview" },
      { type: "findings", ids: ["F-02"] },
      { type: "component", name: "CreativeConcepts" },
    ],
    related: { content: ["intelligence/social-media", "opportunity/international-expansion"], strategies: ["strategy/demand-creation", "strategy/paid-media", "strategy/roadmap"], evidence: ["EV-004", "EV-005"] }, next: "strategy/demand-creation",
  },
  {
    slug: `${I}/google-ads`, section: "intelligence",
    title: B("Google Ads Intelligence", "تحليل إعلانات Google"),
    summary: B("A consultant-reported creative count, an unclassified second number and the classification still required.", "عدد إعلانات إبداعية أبلغ عنه المستشار، ورقم ثانٍ غير مصنّف، والتصنيف المطلوب استكماله."),
    blocks: [
      { type: "component", name: "GoogleAdsStatus" },
      { type: "findings", ids: ["F-08"] },
    ],
    related: { content: ["intelligence/search-demand", "intelligence/gcc-market"], strategies: ["strategy/demand-capture", "strategy/paid-media", "strategy/conversion", "strategy/tracking-crm"], evidence: ["EV-006"] }, next: "strategy/demand-capture",
  },
  {
    slug: `${I}/social-media`, section: "intelligence",
    title: B("Social & Video Channels", "قنوات التواصل والفيديو"),
    summary: B("Official social channels and how an Arabic video and education layer could extend them.", "القنوات الاجتماعية الرسمية وكيف يمكن لطبقة فيديو وتثقيف عربية أن توسّعها."),
    blocks: [
      { type: "callout", tone: "note", text: B("No audience, follower or engagement figures were supplied, so none are shown. The channel list is taken from the official digital-asset directory.", "لم تُقدَّم أرقام للجمهور أو المتابعين أو التفاعل، لذلك لا تُعرض. وقائمة القنوات مأخوذة من دليل الأصول الرقمية الرسمية.") },
      { type: "component", name: "SocialChannels" },
      { type: "text", title: B("Opportunity", "الفرصة"), body: [B("Existing architectural and lifestyle video capability could be repurposed into an Arabic layer — Arabic voice-over, Arabic and English subtitles, and short legal-education videos — subject to Singha Estate approval of every asset.", "يمكن إعادة توظيف القدرة القائمة في فيديو العمارة وأسلوب الحياة في طبقة عربية — تعليق صوتي عربي وترجمة نصية بالعربية والإنجليزية وفيديوهات قصيرة للتثقيف القانوني — رهناً بموافقة سينغا إستيت على كل مادة.")] },
    ],
    related: { content: ["intelligence/meta-ads", "opportunity/buyer-personas"], strategies: ["strategy/demand-creation", "strategy/content"], evidence: ["EV-004"] }, next: "strategy/demand-creation",
  },
];
