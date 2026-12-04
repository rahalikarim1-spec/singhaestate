import { B, type PageDef } from "./types";

const O = "opportunity";
export const opportunityPages: PageDef[] = [
  {
    slug: O, section: "opportunity",
    title: B("The GCC Opportunity", "فرصة أسواق الخليج"),
    summary: B("Why a GCC pilot is worth testing — framed as a hypothesis supported by research, not a forecast.", "لماذا تستحق تجربة الخليج الاختبار — بوصفها فرضية مدعومة بالبحث وليست توقعاً."),
    eyebrow: B("Opportunity", "الفرص"),
    blocks: [
      { type: "lead", text: B("Singha Estate already holds an established digital footprint and a luxury portfolio. What the sample suggests is missing is an Arabic investor layer: native content, ownership education and a qualified consultation path.", "تمتلك سينغا إستيت بصمة رقمية راسخة ومحفظة فاخرة. وما توحي به العيّنة أنه غير موجود هو طبقة للمستثمر العربي: محتوى أصلي، وتثقيف بالتملك، ومسار استشارة مؤهَّل.") },
      { type: "children" },
      { type: "findings", ids: ["F-02", "F-04", "F-12"] },
    ],
    related: { content: ["intelligence/gcc-market"], strategies: ["strategy/acquisition"], evidence: ["EV-003", "EV-004"] }, next: "strategy",
  },
  {
    slug: `${O}/gcc-audience`, section: "opportunity",
    title: B("GCC Audience Hypotheses", "فرضيات الجمهور الخليجي"),
    summary: B("Five distinct kinds of demand that must not be conflated, and the six proposed target markets.", "خمسة أنواع متمايزة من الطلب لا يجوز خلطها، والأسواق المستهدفة الستة المقترحة."),
    blocks: [
      { type: "cards", title: B("Five kinds of demand", "خمسة أنواع من الطلب"), cols: 3, items: [
        { title: B("Direct real estate demand", "طلب عقاري مباشر"), body: B("People searching to buy Thai property now. Small in the Arabic sample.", "أشخاص يبحثون لشراء عقار في تايلاند الآن. صغير في العيّنة العربية.") },
        { title: B("Indirect international investment", "استثمار دولي غير مباشر"), body: B("Interest in overseas property generally (Dubai, London, Turkey, Georgia…). Present; Thailand not yet part of the consideration set.", "اهتمام بالعقار الخارجي عموماً (دبي ولندن وتركيا وجورجيا…). موجود؛ وتايلاند ليست بعد ضمن مجموعة الخيارات.") },
        { title: B("Luxury lifestyle interest", "اهتمام بأسلوب الحياة الفاخر"), body: B("Travel, resorts, hospitality. Not proof of property intent.", "السفر والمنتجعات والضيافة. وليس دليلاً على نية شراء عقار.") },
        { title: B("Ownership education", "تثقيف التملك"), body: B("“Can foreigners buy…?” questions — high volume worldwide in English.", "أسئلة «هل يحق للأجانب شراء…؟» — حجم مرتفع عالمياً بالإنجليزية.") },
        { title: B("Residency questions", "أسئلة الإقامة"), body: B("Interest in long-term residence pathways, often alongside ownership.", "اهتمام بمسارات الإقامة طويلة الأمد، غالباً بالتزامن مع التملك.") },
      ] },
      { type: "callout", tone: "warn", text: B("Not every wealthy Gulf visitor to Thailand is a potential investor, and search behaviour does not prove HNWI status. No wealth is inferred from nationality.", "ليس كل زائر خليجي ثري لتايلاند مستثمراً محتملاً، وسلوك البحث لا يثبت صفة أصحاب الثروات. ولا يُستدل على الثروة من الجنسية.") },
      { type: "component", name: "MarketSelector" },
      { type: "findings", ids: ["F-05"] },
    ],
    related: { content: ["opportunity/buyer-personas", "intelligence/gcc-market"], strategies: ["strategy/acquisition"], evidence: ["EV-003", "EV-M1"] }, next: "opportunity/buyer-personas",
  },
  {
    slug: `${O}/buyer-personas`, section: "opportunity",
    title: B("Buyer Persona Hypotheses", "فرضيات شخصيات المشترين"),
    summary: B("Six research-based hypotheses with questions, channels and a qualification path — none confirmed as customer segments.", "ست فرضيات مبنية على البحث مع الأسئلة والقنوات ومسار التأهيل — ولم يتأكد أي منها بوصفه شريحة عملاء."),
    blocks: [{ type: "component", name: "BuyerPersonas" }, { type: "findings", ids: ["F-07"] }],
    related: { content: ["investor-experience/guides", "opportunity/product-market-fit"], strategies: ["strategy/content", "strategy/paid-media"], evidence: ["EV-002"] }, next: "opportunity/product-market-fit",
  },
  {
    slug: `${O}/product-market-fit`, section: "opportunity",
    title: B("Product–Market Fit", "ملاءمة المنتج للسوق"),
    summary: B("Which property types may suit an international buyer journey first — and the conditions that must be confirmed.", "أي أنواع العقارات قد تناسب رحلة المشتري الدولي أولاً — والشروط التي يجب تأكيدها."),
    blocks: [
      { type: "table", title: B("Hypothesis by property category", "الفرضية حسب فئة العقار"), head: [B("Category", "الفئة"), B("Hypothesis", "الفرضية"), B("Condition to confirm", "الشرط المطلوب تأكيده")], rows: [
        [B("Condominiums", "الشقق (كوندومينيوم)"), B("May offer a clearer foreign freehold journey.", "قد توفر مساراً أوضح للتملك الحر للأجانب."), B("Current inventory and available foreign quota.", "المخزون الحالي وحصة الأجانب المتاحة.")],
        [B("Luxury detached houses", "المنازل المستقلة الفاخرة"), B("Appeal to lifestyle buyers but involve land-ownership restrictions for foreigners.", "تجذب مشتري نمط الحياة لكنها تنطوي على قيود تملك الأرض للأجانب."), B("Qualified Thai legal review of any structure.", "مراجعة قانونية تايلاندية مؤهلة لأي هيكل.")],
        [B("Ultra-luxury residences", "المساكن فائقة الفخامة"), B("Likely reached via private networks and referrals more than search.", "يُرجَّح الوصول إليها عبر الشبكات الخاصة والإحالات أكثر من البحث."), B("Developer approval of positioning and channels.", "موافقة المطوّر على التموضع والقنوات.")],
        [B("Home offices", "المنازل المكتبية"), B("Fit unclear for the GCC pilot; not assessed.", "ملاءمتها غير واضحة لتجربة الخليج؛ ولم تُقيَّم."), B("Product review with the residential team.", "مراجعة المنتج مع فريق العقارات السكنية.")],
      ] },
      { type: "text", title: B("Proposed pilot reference", "المرجع التجريبي المقترح"), body: [B("THE EXTRO Phayathai–Rangnam is the proposed condominium reference. It is not confirmed as available: it remains conditional on current inventory, foreign ownership quota, developer approval, verified documentation, approved commercial information and legal eligibility.", "يُقترح THE EXTRO Phayathai–Rangnam مرجعاً للشقق. ولم يتأكد توفره: فهو مشروط بالمخزون الحالي وحصة الملكية الأجنبية وموافقة المطوّر والوثائق المُتحقَّق منها والمعلومات التجارية المعتمدة والأهلية القانونية.")] },
      { type: "findings", ids: ["F-11"] },
    ],
    related: { content: ["intelligence/residential-portfolio", "investor-experience/properties/the-extro"], strategies: ["strategy/acquisition"], evidence: ["EV-011", "EV-013"] }, next: "investor-experience/properties/the-extro",
  },
  {
    slug: `${O}/ownership`, section: "opportunity",
    title: B("Foreign Ownership Opportunity", "فرصة التملك للأجانب"),
    summary: B("49% of the condominium. 100% of an individual unit — the most misunderstood fact in the buyer journey.", "49% من المبنى. و100% من الوحدة — أكثر الحقائق التباساً في رحلة المشتري."),
    blocks: [
      { type: "component", name: "OwnershipHeadline" },
      { type: "component", name: "QuotaIllustration" },
      { type: "bullets", title: B("Where this leads", "إلى أين يقود هذا"), items: [B("Full guide with official sources → Foreign ownership guide", "الدليل الكامل بمصادر رسمية ← دليل التملك للأجانب"), B("Quota mechanics → Foreign quota guide", "آلية الحصة ← دليل حصة الأجانب"), B("Experience it as an investor → THE EXTRO concept", "جرّبه بعين المستثمر ← مفهوم THE EXTRO")] },
      { type: "findings", ids: ["F-12"] },
      { type: "disclaimer" },
    ],
    legal: true,
    related: { content: ["investor-experience/guides/foreign-ownership", "investor-experience/guides/foreign-quota", "investor-experience/properties/the-extro"], strategies: ["strategy/content"], evidence: ["EV-L1", "EV-L2", "EV-L3", "EV-L4"] }, next: "opportunity/ltr-visa",
  },
  {
    slug: `${O}/ltr-visa`, section: "opportunity",
    title: B("Long-Term Resident Visa Opportunity", "فرصة تأشيرة الإقامة طويلة الأمد"),
    summary: B("The 2025 revised LTR framework for Wealthy Global Citizens, and what it does not do.", "إطار LTR المنقّح لعام 2025 لفئة المواطنين العالميين الأثرياء، وما لا يفعله."),
    blocks: [
      { type: "component", name: "LTRCard" },
      { type: "component", name: "LTRDistinctions" },
      { type: "findings", ids: ["F-13"] },
      { type: "disclaimer" },
    ],
    legal: true,
    related: { content: ["investor-experience/guides/ltr-visa", "investor-experience/guides/ltr-2025-updates", "investor-experience/guides/foreign-ownership", "investor-experience/consultation"], strategies: ["strategy/content"], evidence: ["EV-B1", "EV-B2", "EV-B3", "EV-B4"] }, next: "opportunity/international-expansion",
  },
  {
    slug: `${O}/international-expansion`, section: "opportunity",
    title: B("International Expansion Architecture", "بنية التوسع الدولي"),
    summary: B("A proposed future Arabic architecture and how a GCC pilot could become a multi-language growth framework.", "بنية عربية مستقبلية مقترحة وكيف يمكن أن تصبح تجربة الخليج إطار نمو متعدد اللغات."),
    blocks: [
      { type: "callout", tone: "note", text: B("The structure below is a proposal subject to Singha Estate approval. Nothing is implemented on the real Singha Estate domain.", "البنية أدناه مقترح رهناً بموافقة سينغا إستيت. ولا يُنفَّذ شيء على النطاق الفعلي لسينغا إستيت.") },
      { type: "component", name: "FutureArchitecture" },
      { type: "component", name: "ExpansionMarkets" },
      { type: "findings", ids: ["F-01", "F-09"] },
    ],
    related: { content: ["intelligence/technical-seo"], strategies: ["strategy/seo-geo", "strategy/roadmap"], evidence: ["EV-001", "EV-008"] }, next: "strategy/seo-geo",
  },
];
