import { B, type PageDef } from "./types";

export const partnershipPages: PageDef[] = [
  {
    slug: "partnership", section: "partnership",
    title: B("Strategic Partnership", "الشراكة الاستراتيجية"),
    summary: B("How Arabic Market Asia could complement Singha Estate's existing team — scope, commercial framework and next steps.", "كيف يمكن لـ Arabic Market Asia أن تكمّل فريق سينغا إستيت القائم — النطاق والإطار التجاري والخطوات التالية."),
    eyebrow: B("Partnership", "الشراكة"),
    blocks: [
      { type: "lead", text: B("An additional international acquisition channel on top of Singha Estate's existing marketing infrastructure — not a replacement for it.", "قناة استقطاب دولية إضافية فوق البنية التسويقية القائمة لسينغا إستيت — وليست بديلاً عنها.") },
      { type: "children" },
      { type: "component", name: "PartnershipCTA" },
    ],
    related: { content: ["about"], strategies: ["strategy/roadmap"], evidence: ["EV-P1"] }, next: "partnership/services",
  },
  {
    slug: "partnership/services", section: "partnership",
    title: B("Services", "الخدمات"),
    summary: B("Eleven capabilities, described at the level needed for scoping — not as a full implementation manual.", "إحدى عشرة قدرة موصوفة بالمستوى اللازم لتحديد النطاق — وليست دليل تنفيذ كاملاً."),
    blocks: [{ type: "component", name: "ServicesList" }, { type: "component", name: "ResponsibilitySplit" }],
    related: { content: ["about"], strategies: ["strategy/acquisition", "strategy/roadmap"], evidence: ["EV-P1"] }, next: "partnership/commercial-framework",
  },
  {
    slug: "partnership/commercial-framework", section: "partnership",
    title: B("Commercial Framework", "الإطار التجاري"),
    summary: B("Pricing categories without binding prices. Terms to be agreed following the discovery meeting.", "فئات التسعير دون أسعار ملزمة. تُحدَّد الشروط بعد الاجتماع الاستكشافي."),
    blocks: [{ type: "component", name: "PricingFramework" }],
    related: { content: ["partnership/services"], strategies: ["strategy/forecast"], evidence: ["EV-S1"] }, next: "partnership/next-steps",
  },
  {
    slug: "partnership/next-steps", section: "partnership",
    title: B("Next Steps", "الخطوات التالية"),
    summary: B("From discovery meeting to pilot implementation.", "من الاجتماع الاستكشافي إلى تنفيذ التجربة."),
    blocks: [{ type: "component", name: "NextSteps" }, { type: "component", name: "OpenItems" }, { type: "component", name: "PartnershipCTA" }],
    related: { content: ["about"], strategies: ["strategy/roadmap"], evidence: ["EV-P1"] }, next: "about",
  },
  {
    slug: "about", section: "meta",
    title: B("About the Growth Partner", "نبذة عن شريك النمو"),
    summary: B("Beyond Translation. Beyond Advertising.", "أبعد من الترجمة. وأبعد من الإعلان."),
    blocks: [{ type: "component", name: "ProfessionalProfile" }],
    related: { content: ["partnership/services"], strategies: ["strategy/acquisition"], evidence: ["EV-P1"] }, next: "partnership",
  },
  {
    slug: "evidence", section: "meta",
    title: B("Evidence & Sources", "الأدلة والمصادر"),
    summary: B("Every numerical claim and legal statement traces to a record here, with its verification status and limitations.", "كل ادعاء رقمي وعبارة قانونية يعود إلى سجل هنا، مع حالة التحقق والقيود."),
    blocks: [{ type: "component", name: "EvidenceLibrary" }],
    related: { content: ["methodology"], strategies: ["strategy/tracking-crm"] }, next: "methodology",
  },
  {
    slug: "methodology", section: "meta",
    title: B("Methodology & Data Integrity", "المنهجية وسلامة البيانات"),
    summary: B("Rules that govern how data is displayed, what is never inferred and how research files are reconciled.", "القواعد التي تحكم عرض البيانات، وما لا يُستنتج أبداً، وكيف تُطابَق ملفات البحث."),
    blocks: [{ type: "component", name: "Methodology" }],
    related: { content: ["evidence"], strategies: ["strategy/tracking-crm"], evidence: ["EV-002"] }, next: "evidence",
  },
];
