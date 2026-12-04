import { B, type PageDef } from "./types";

const S = "strategy";
export const strategyPages: PageDef[] = [
  {
    slug: S, section: "strategy",
    title: B("Growth Strategy", "استراتيجية النمو"),
    summary: B("Intelligence before advertising. Education before conversion. Qualified acquisition before lead volume.", "الذكاء قبل الإعلان. والتثقيف قبل التحويل. والاستقطاب المؤهَّل قبل حجم العملاء."),
    eyebrow: B("Strategy", "الاستراتيجية"),
    blocks: [
      { type: "lead", text: B("Beyond Translation. Beyond Advertising. Beyond Lead Generation. The model combines market intelligence, native Arabic content, legal education, demand capture, demand creation, conversion architecture, qualified acquisition and commercial measurement.", "أبعد من الترجمة، وأبعد من الإعلان، وأبعد من توليد العملاء. يجمع النموذج بين ذكاء السوق والمحتوى العربي الأصلي والتثقيف القانوني والتقاط الطلب وصناعته وبنية التحويل والاستقطاب المؤهَّل والقياس التجاري.") },
      { type: "component", name: "Ecosystem" },
      { type: "children" },
    ],
    related: { content: ["opportunity"], evidence: ["EV-002", "EV-004"] }, next: "strategy/acquisition",
  },
  {
    slug: `${S}/acquisition`, section: "strategy",
    title: B("Acquisition Strategy & Funnel", "استراتيجية الاستقطاب والقمع"),
    summary: B("Ten stages from market intelligence to revenue attribution — each linked to its strategy page.", "عشر مراحل من ذكاء السوق إلى إسناد الإيرادات — كل منها مرتبط بصفحة الاستراتيجية الخاصة به."),
    blocks: [
      { type: "component", name: "Funnel" },
      { type: "bullets", title: B("Four acquisition engines", "أربعة محركات للاستقطاب"), items: [B("Demand capture — Google Search for existing property intent.", "التقاط الطلب — بحث جوجل للنية العقارية القائمة."), B("Demand creation — Meta, YouTube and editorial content for audiences who know Thailand but are not yet searching for property.", "صناعة الطلب — ميتا ويوتيوب والمحتوى التحريري لجمهور يعرف تايلاند ولا يبحث بعد عن عقار."), B("Organic acquisition — Arabic and English SEO, content hub and GEO.", "الاستقطاب العضوي — SEO عربي وإنجليزي ومركز محتوى وGEO."), B("Strategic partnerships — proposed channels only; no existing partnerships are claimed.", "الشراكات الاستراتيجية — قنوات مقترحة فقط؛ ولا تُدّعى شراكات قائمة.")] },
      { type: "findings", ids: ["F-04", "F-05", "F-07"] },
    ],
    related: { content: ["opportunity/gcc-audience", "opportunity/buyer-personas"], strategies: ["strategy/demand-capture", "strategy/demand-creation", "strategy/roadmap"], evidence: ["EV-002", "EV-003"] }, next: "strategy/demand-capture",
  },
  {
    slug: `${S}/demand-capture`, section: "strategy",
    title: B("Demand Capture", "التقاط الطلب"),
    summary: B("Google Search structure for existing property intent — to be confirmed after scope and portfolio are known.", "هيكل بحث جوجل للنية العقارية القائمة — يُؤكَّد بعد تحديد النطاق والمحفظة."),
    blocks: [
      { type: "cards", title: B("Proposed ad-group families", "عائلات المجموعات الإعلانية المقترحة"), cols: 3, items: [
        { title: B("Thai property demand", "الطلب على عقارات تايلاند"), body: B("e.g. buy property in Thailand — English and Arabic where research supports it.", "مثل شراء عقار في تايلاند — بالإنجليزية والعربية حيث يدعم البحث ذلك.") },
        { title: B("Bangkok condominium demand", "الطلب على شقق بانكوك"), body: B("Condominium-led terms aligned with approved inventory.", "مصطلحات الشقق المتوافقة مع المخزون المعتمد.") },
        { title: B("Luxury property demand", "الطلب على العقارات الفاخرة"), body: B("Luxury homes, condos, branded residences.", "المنازل والشقق والمساكن ذات العلامات الفاخرة.") },
        { title: B("International investment demand", "الطلب على الاستثمار الدولي"), body: B("Overseas and international property investment — higher bids; test carefully.", "الاستثمار العقاري الخارجي والدولي — مزايدات أعلى؛ يُختبر بحذر.") },
        { title: B("Foreign-ownership questions", "أسئلة التملك للأجانب"), body: B("Education-led queries routed to guides, not property pages.", "استعلامات تثقيفية توجَّه إلى الأدلة لا إلى صفحات العقار.") },
        { title: B("Brand and property searches", "البحث عن العلامة والمشاريع"), body: B("Singha Estate and project names, including Arabic transliterations.", "سينغا إستيت وأسماء المشاريع بما فيها التهجئة العربية.") },
      ] },
      { type: "bullets", title: B("Structural rules", "قواعد الهيكلة"), items: [B("Separate brand, non-brand, property-specific, investment and legal-education campaigns.", "الفصل بين حملات العلامة وغير العلامة والخاصة بالعقار والاستثمار والتثقيف القانوني."), B("Geo-target on validated market demand only.", "الاستهداف الجغرافي بحسب طلب مُتحقَّق منه فقط."), B("No real campaigns are activated by this presentation.", "لا يفعّل هذا العرض أي حملات فعلية.")] },
      { type: "findings", ids: ["F-03", "F-11"] },
    ],
    related: { content: ["intelligence/search-demand", "intelligence/google-ads"], strategies: ["strategy/paid-media", "strategy/tracking-crm"], evidence: ["EV-002", "EV-006"] }, next: "strategy/demand-creation",
  },
  {
    slug: `${S}/demand-creation`, section: "strategy",
    title: B("Demand Creation", "صناعة الطلب"),
    summary: B("Meta, YouTube and editorial education for audiences who know Thailand but are not yet searching for property.", "ميتا ويوتيوب والتثقيف التحريري لجمهور يعرف تايلاند ولا يبحث بعد عن عقار."),
    blocks: [
      { type: "callout", tone: "note", title: B("Strategic hypothesis", "فرضية استراتيجية"), text: B("A portion of the GCC audience may know Thailand through tourism, hospitality, business or lifestyle without actively searching for property. The pilot tests whether educational and property content can create relevant investor interest. Broad tourism traffic is not proof of investment demand.", "قد يعرف جزء من الجمهور الخليجي تايلاند عبر السياحة أو الضيافة أو الأعمال أو أسلوب الحياة دون أن يبحث فعلاً عن عقار. وتختبر التجربة ما إذا كان المحتوى التثقيفي والعقاري قادراً على خلق اهتمام استثماري ملائم. وحركة السياحة الواسعة ليست دليلاً على طلب استثماري.") },
      { type: "bullets", title: B("Content formats to test", "صيغ المحتوى المقترحة للاختبار"), items: [B("Arabic educational videos (ownership, residency, buying process)", "فيديوهات تثقيفية عربية (التملك والإقامة وإجراءات الشراء)"), B("Architectural storytelling with Arabic voice-over and bilingual subtitles", "سرد معماري بتعليق عربي وترجمة ثنائية"), B("Luxury editorial content on Bangkok living", "محتوى تحريري فاخر عن الحياة في بانكوك"), B("Private-consultation calls to action", "دعوات إلى استشارة خاصة")] },
      { type: "component", name: "CreativeConcepts" },
      { type: "findings", ids: ["F-02", "F-04"] },
    ],
    related: { content: ["intelligence/meta-ads", "intelligence/social-media", "investor-experience"], strategies: ["strategy/paid-media", "strategy/roadmap"], evidence: ["EV-004"] }, next: "strategy/paid-media",
  },
  {
    slug: `${S}/paid-media`, section: "strategy",
    title: B("Paid Media Framework", "إطار الإعلانات المدفوعة"),
    summary: B("Channel roles, policy compliance and measurement principles — before any budget is committed.", "أدوار القنوات والامتثال للسياسات ومبادئ القياس — قبل الالتزام بأي ميزانية."),
    blocks: [
      { type: "table", title: B("Channel roles", "أدوار القنوات"), head: [B("Channel", "القناة"), B("Role", "الدور"), B("Primary KPI", "المؤشر الرئيسي")], rows: [
        [B("Google Search", "بحث جوجل"), B("Capture existing intent", "التقاط النية القائمة"), B("Cost per qualified lead", "تكلفة العميل المؤهَّل")],
        [B("Meta", "ميتا"), B("Create and test demand", "صناعة الطلب واختباره"), B("Engagement → consultation rate", "التفاعل ← معدل الاستشارات")],
        [B("YouTube", "يوتيوب"), B("Educational video and storytelling", "الفيديو التثقيفي والسرد"), B("View-through to guide engagement", "من المشاهدة إلى التفاعل مع الدليل")],
        [B("Organic & AI search", "البحث العضوي وبحث الذكاء الاصطناعي"), B("Durable education-led acquisition", "استقطاب مستدام قائم على التثقيف"), B("Qualified organic sessions", "الجلسات العضوية المؤهَّلة")],
      ] },
      { type: "bullets", title: B("Compliance guardrails", "ضوابط الامتثال"), items: [B("Check current Google and Meta advertising policies, including housing/real-estate rules, before launch.", "فحص سياسات جوجل وميتا الإعلانية الحالية، بما فيها قواعد الإسكان والعقارات، قبل الإطلاق."), B("No discriminatory targeting or unsupported audience options.", "لا استهداف تمييزي ولا خيارات جمهور غير مدعومة."), B("No campaign budget or structure is proposed until scope and portfolio are confirmed.", "لا تُقترح ميزانية أو هيكل حملات قبل تأكيد النطاق والمحفظة.")] },
      { type: "findings", ids: ["F-08", "F-02"] },
    ],
    related: { content: ["intelligence/meta-ads", "intelligence/google-ads"], strategies: ["strategy/conversion", "strategy/tracking-crm", "strategy/forecast"], evidence: ["EV-004", "EV-006"] }, next: "strategy/seo-geo",
  },
  {
    slug: `${S}/seo-geo`, section: "strategy",
    title: B("SEO & GEO Strategy", "استراتيجية SEO وGEO"),
    summary: B("Technical, international and Arabic SEO, plus readiness for AI-assisted discovery — without ranking or citation guarantees.", "SEO تقني ودولي وعربي، وجاهزية للاكتشاف بمساعدة الذكاء الاصطناعي — دون ضمانات للترتيب أو الاستشهاد."),
    blocks: [
      { type: "bullets", title: B("Proposed public implementation standards", "معايير التنفيذ العام المقترحة"), items: [
        B("Server-rendered or appropriately pre-rendered content; crawlable navigation; clean URLs", "محتوى معروض من الخادم أو مسبق العرض بصورة مناسبة؛ وتنقل قابل للزحف؛ وروابط نظيفة"),
        B("Self-referencing canonicals and correct hreflang relationships", "وسوم canonical ذاتية الإشارة وعلاقات hreflang صحيحة"),
        B("Locale-specific metadata and accurate lang/dir declarations", "بيانات وصفية خاصة بكل لغة وإعلانات lang/dir صحيحة"),
        B("XML sitemaps, image optimisation, mobile performance and accessible HTML", "خرائط XML وتحسين الصور وأداء الجوال وHTML متاح"),
        B("Legal source citations, author/reviewer information and visible update dates", "استشهادات بالمصادر القانونية ومعلومات الكاتب والمراجع وتواريخ تحديث ظاهرة"),
      ] },
      { type: "text", title: B("Structured data", "البيانات المنظمة"), body: [B("Potential types where applicable: Organization, WebSite, BreadcrumbList, Article and supported property-related Schema.org types. Applicability must be validated per page; no rich results are promised.", "الأنواع المحتملة عند الانطباق: Organization وWebSite وBreadcrumbList وArticle وأنواع Schema.org العقارية المدعومة. يجب التحقق من الملاءمة لكل صفحة؛ ولا تُوعد بنتائج مميزة.")] },
      { type: "text", title: B("GEO objective", "هدف GEO"), body: [B("Make accurate, well-structured, trustworthy content easier to discover, interpret and cite across Google Search and AI search experiences, ChatGPT, Gemini, Perplexity and similar systems. Rankings and AI citations are not guaranteed, and no GEO visibility score is invented.", "جعل المحتوى الدقيق والمنظم والموثوق أسهل اكتشافاً وفهماً واستشهاداً به عبر بحث جوجل وتجارب بحث الذكاء الاصطناعي وChatGPT وGemini وPerplexity وأنظمة مشابهة. ولا تُضمن الترتيبات أو الاستشهادات، ولا تُختلق درجات ظهور GEO.")] },
      { type: "text", title: B("Country pages — only when genuinely differentiated", "صفحات الدول — فقط عند وجود تمايز حقيقي"), body: [B("Future country pages (Saudi Arabia, UAE, Qatar, Kuwait, Bahrain, Oman) should exist only with differentiated content: country-specific investor questions, verified search behaviour, currency, banking, legal eligibility, relevant property and communication expectations. No doorway pages and no find-and-replace of country names.", "ينبغي ألا توجد صفحات الدول المستقبلية (السعودية والإمارات وقطر والكويت والبحرين وعُمان) إلا بمحتوى متمايز: أسئلة مستثمر خاصة بكل دولة وسلوك بحث مُتحقَّق منه والعملة والمصارف والأهلية القانونية والعقارات المناسبة وتوقعات التواصل. لا صفحات بوابة ولا استبدال أسماء الدول في نص متطابق.")] },
      { type: "callout", tone: "note", title: B("Private proposal vs public site", "العرض الخاص مقابل الموقع العام"), text: B("This presentation is deliberately private: noindex, nofollow, noarchive, authentication-protected and excluded from sitemaps. Those rules are a security requirement of the proposal, not SEO advice for the future public Arabic website.", "هذا العرض خاص عمداً: noindex وnofollow وnoarchive ومحمي بالمصادقة ومستبعد من خرائط الموقع. وهذه القواعد متطلب أمني للمقترح وليست نصيحة SEO للموقع العربي العام المستقبلي.") },
      { type: "findings", ids: ["F-09", "F-01"] },
    ],
    related: { content: ["intelligence/technical-seo", "opportunity/international-expansion"], strategies: ["strategy/content"], evidence: ["EV-007", "EV-008"] }, next: "strategy/content",
  },
  {
    slug: `${S}/content`, section: "strategy",
    title: B("Content & Education Hub", "مركز المحتوى والتثقيف"),
    summary: B("Native Arabic content clusters that answer investor questions before asking for a consultation.", "مجموعات محتوى عربي أصلي تجيب عن أسئلة المستثمر قبل طلب الاستشارة."),
    blocks: [
      { type: "table", title: B("Content clusters", "مجموعات المحتوى"), head: [B("Cluster", "المجموعة"), B("Purpose", "الغاية"), B("Persona fit", "ملاءمة الشخصية"), B("Next step", "الخطوة التالية")], rows: [
        [B("Ownership & quota", "التملك والحصة"), B("Remove legal uncertainty", "إزالة عدم اليقين القانوني"), B("Investor, Wealth diversification", "المستثمر، تنويع الثروة"), B("Consultation", "الاستشارة")],
        [B("Residency (LTR)", "الإقامة (LTR)"), B("Clarify residence vs ownership", "توضيح الإقامة مقابل التملك"), B("Long-term residence candidate", "مرشح الإقامة طويلة الأمد"), B("Consultation", "الاستشارة")],
        [B("Buying process", "إجراءات الشراء"), B("Make the journey tangible", "جعل الرحلة ملموسة"), B("All", "الجميع"), B("Property page", "صفحة العقار")],
        [B("Bangkok living", "الحياة في بانكوك"), B("Inspire lifestyle fit", "إلهام ملاءمة أسلوب الحياة"), B("Lifestyle, Second home, Family", "نمط الحياة والمنزل الثاني والعائلة"), B("Property page", "صفحة العقار")],
      ] },
      { type: "bullets", title: B("Arabic content principles", "مبادئ المحتوى العربي"), items: [B("Written natively in Modern Standard Arabic — never auto-translated.", "يُكتب أصلاً بالعربية الفصحى المعاصرة — ولا يُترجم آلياً."), B("Every legal statement carries an official source, scope, last-verified date and disclaimer.", "كل عبارة قانونية تحمل مصدراً رسمياً ونطاقاً وتاريخ آخر تحقق وإخلاء مسؤولية."), B("Developer approval before publication.", "موافقة المطوّر قبل النشر.")] },
      { type: "links", title: B("Live concept guides", "أدلة المفهوم التفاعلية"), items: [
        { label: B("Foreign ownership guide", "دليل التملك للأجانب"), href: "investor-experience/guides/foreign-ownership" },
        { label: B("LTR visa guide", "دليل تأشيرة LTR"), href: "investor-experience/guides/ltr-visa" },
        { label: B("Buying process", "إجراءات الشراء"), href: "investor-experience/guides/buying-process" },
      ] },
      { type: "findings", ids: ["F-06", "F-12", "F-13"] },
    ],
    related: { content: ["investor-experience/guides", "opportunity/buyer-personas"], strategies: ["strategy/conversion", "strategy/seo-geo"], evidence: ["EV-002", "EV-L1"] }, next: "strategy/conversion",
  },
  {
    slug: `${S}/conversion`, section: "strategy",
    title: B("Conversion Architecture", "بنية التحويل"),
    summary: B("From education to qualified consultation — the page anatomy and qualification path demonstrated in the investor concept.", "من التثقيف إلى الاستشارة المؤهَّلة — تشريح الصفحة ومسار التأهيل كما يظهران في مفهوم المستثمر."),
    blocks: [
      { type: "bullets", title: B("Landing page anatomy", "تشريح صفحة الهبوط"), items: [B("One clear promise in the visitor's language", "وعد واحد واضح بلغة الزائر"), B("Ownership clarity above the fold for relevant journeys", "وضوح التملك في أعلى الصفحة للرحلات ذات الصلة"), B("Official-source citations and disclaimers", "استشهادات بمصادر رسمية وإخلاءات مسؤولية"), B("Qualified, short form with a private-consultation CTA", "نموذج قصير مؤهِّل مع دعوة لاستشارة خاصة"), B("Approved communication channels only", "قنوات تواصل معتمدة فقط")] },
      { type: "text", title: B("Try the qualification form", "جرّب نموذج التأهيل"), body: [B("The consultation form in the investor concept demonstrates the qualification architecture. It is local-only: nothing is transmitted and no CRM record is created.", "يوضح نموذج الاستشارة في مفهوم المستثمر بنية التأهيل. وهو محلي فقط: لا يُرسل شيء ولا يُنشأ سجل في CRM.")] },
      { type: "links", items: [{ label: B("Open the demo consultation form", "افتح نموذج الاستشارة التوضيحي"), href: "investor-experience/consultation" }] },
      { type: "findings", ids: ["F-06"] },
    ],
    related: { content: ["investor-experience/consultation", "investor-experience/properties/the-extro"], strategies: ["strategy/tracking-crm", "strategy/paid-media"], evidence: ["EV-002"] }, next: "strategy/tracking-crm",
  },
  {
    slug: `${S}/tracking-crm`, section: "strategy",
    title: B("Tracking, CRM & KPIs", "التتبع وCRM ومؤشرات الأداء"),
    summary: B("A measurement concept that connects marketing to qualified leads, viewings, reservations and completed sales.", "مفهوم قياس يربط التسويق بالعملاء المؤهلين والمعاينات والحجوزات والمبيعات المكتملة."),
    blocks: [
      { type: "callout", tone: "note", title: B("Measurement concept", "مفهوم قياس"), text: B("Clearly labelled concept. No tracking is installed on this presentation, no tracking IDs are used and no dashboard here represents real company performance.", "مفهوم موسوم بوضوح. لا يُثبَّت أي تتبع في هذا العرض ولا تُستخدم معرّفات تتبع ولا تمثل أي لوحة هنا أداءً فعلياً للشركة.") },
      { type: "component", name: "TrackingArchitecture" },
      { type: "findings", ids: ["F-14"] },
    ],
    related: { content: ["intelligence/google-ads", "investor-experience/consultation"], strategies: ["strategy/forecast", "strategy/roadmap"], evidence: ["EV-001"] }, next: "strategy/forecast",
  },
  {
    slug: `${S}/forecast`, section: "strategy",
    title: B("Acquisition Simulator", "محاكي الاستقطاب"),
    summary: B("An editable scenario model with transparent formulas — illustrative only, never a forecast.", "نموذج سيناريوهات قابل للتعديل بمعادلات شفافة — توضيحي فقط وليس توقعاً."),
    blocks: [{ type: "component", name: "Simulator" }, { type: "findings", ids: ["F-10"] }],
    related: { content: ["intelligence/financial-performance"], strategies: ["strategy/tracking-crm", "strategy/roadmap"], evidence: ["EV-S1"] }, next: "strategy/roadmap",
  },
  {
    slug: `${S}/roadmap`, section: "strategy",
    title: B("90-Day Pilot Roadmap", "خارطة طريق التجربة لـ 90 يوماً"),
    summary: B("Foundation, controlled acquisition, then optimisation and commercial evaluation.", "التأسيس، ثم الاستقطاب المضبوط، ثم التحسين والتقييم التجاري."),
    blocks: [{ type: "component", name: "Roadmap" }],
    related: { content: ["opportunity/product-market-fit"], strategies: ["strategy/acquisition", "strategy/tracking-crm"], evidence: ["EV-S1"] }, next: "partnership",
  },
];
