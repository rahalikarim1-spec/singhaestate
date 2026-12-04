import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Bi, Ctx } from "@/types";
import { href as lhref, t } from "@/lib/i18n";
import { data } from "@/lib/data";
import { researchManifest } from "@/lib/data/research";
import { B } from "@/content/types";
import { pageTitle } from "@/content/registry";
import { T } from "../shared/T";
import { EvidenceBadge } from "../shared/EvidenceBadge";
import { SourceLink } from "../shared/SourceLink";
import { ConceptArt } from "../shared/ConceptArt";

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={`thin-border bg-white p-5 ${className}`}>{children}</div>;
const H3 = ({ children }: { children: React.ReactNode }) => <h3 className="font-display mb-4 text-2xl text-forest md:text-3xl">{children}</h3>;
const Eyebrow = ({ children }: { children: React.ReactNode }) => <p className="tracking-eyebrow text-[11px] font-semibold uppercase text-gold-ink">{children}</p>;
const nb = (ctx: Ctx): Ctx => ({ ...ctx, bilingual: false });

/* ---------------- Company ---------------- */
export function CompanyDivisions({ ctx }: { ctx: Ctx }) {
  const c = data.company;
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {c.divisions.map((d) => (<Card key={d.id}><Eyebrow>{ctx.locale === "ar" ? "قطاع" : "Division"}</Eyebrow><p className="font-display mt-1 text-xl text-forest">{d[ctx.locale]}</p></Card>))}
      </div>
      <Card><p><T b={c.context as Bi} ctx={ctx} /></p><p className="mt-3 text-sm text-graphite/80"><T b={c.status as Bi} ctx={ctx} /></p></Card>
    </div>
  );
}
export function CompanyReferences({ ctx }: { ctx: Ctx }) {
  return (
    <div>
      <H3>{ctx.locale === "ar" ? "المراجع الرسمية" : "Official references"}</H3>
      <ul className="grid gap-2 sm:grid-cols-2">
        {data.company.officialReferences.map((r) => (<li key={r.href} className="thin-border flex items-center justify-between gap-3 bg-white px-4 py-3"><SourceLink href={r.href} locale={ctx.locale}>{r.label[ctx.locale]}</SourceLink><EvidenceBadge status="verified-official" locale={ctx.locale} /></li>))}
      </ul>
    </div>
  );
}

/* ---------------- Digital footprint ---------------- */
function Bar({ pct, label, tone = "gold" }: { pct: number; label: string; tone?: "gold" | "forest" }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm"><span>{label}</span><span className="num font-semibold">{pct}%</span></div>
      <div className="h-3 bg-warm-grey" role="img" aria-label={`${label}: ${pct}%`}><div className={`h-full ${tone === "gold" ? "bg-warm-gold" : "bg-forest"}`} style={{ width: `${pct}%` }} /></div>
    </div>
  );
}
export function DigitalFootprint({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const f = data.footprint;
  return (
    <div className="grid gap-10">
      <div className="flex flex-wrap items-center gap-3 text-sm"><EvidenceBadge status="third-party" locale={L} /><span>{t(L, "common.source")}: {f.source} · {f.domain} · {L === "ar" ? "نطاق جذري" : "Root domain"} · {f.period}</span></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {f.metrics.map((m) => (
          <Card key={m.id} className="flex flex-col">
            <p className="font-display num text-4xl text-forest">{m.value}</p>
            <h3 className="mt-1 text-sm font-semibold"><T b={m.label as Bi} ctx={ctx} /></h3>
            {"delta" in m && m.delta && <p className="num mt-1 text-xs text-gold-ink">{L === "ar" ? "التغير الشهري" : "Monthly change"}: {m.delta as string}</p>}
            <p className="mt-2 text-xs text-graphite/80">{t(L, "common.definition")}: {(m.def as Bi)[L]}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <H3>{L === "ar" ? "توزيع الروابط الخلفية" : "Backlink distribution"}</H3>
          <div className="grid gap-4">
            <Bar pct={81} label={L === "ar" ? "روابط dofollow (من 16,000)" : "Dofollow backlinks (of 16,000)"} tone="forest" />
            <Bar pct={19} label={L === "ar" ? "غير dofollow (مشتقة: 100% − 81%)" : "Not dofollow (derived: 100% − 81%)"} />
            <Bar pct={69} label={L === "ar" ? "مواقع مُحيلة dofollow (من 2,900)" : "Dofollow linking websites (of 2,900)"} tone="forest" />
            <Bar pct={31} label={L === "ar" ? "غير dofollow (مشتقة)" : "Not dofollow (derived)"} />
          </div>
        </Card>
        <Card>
          <H3>{L === "ar" ? "القنوات والدول المعروضة" : "Displayed channels and countries"}</H3>
          <p className="text-sm font-semibold">{L === "ar" ? "القنوات الأولى المعروضة" : "Top displayed channels"}</p>
          <ul className="mb-4 list-disc ps-5 text-sm">{f.channels.map((c) => <li key={c}>{c}</li>)}</ul>
          <p className="text-sm font-semibold">{L === "ar" ? "الدول الأولى المعروضة" : "Top displayed countries"}</p>
          <ul className="mb-4 list-disc ps-5 text-sm">{f.countries.map((c) => <li key={c}>{c}</li>)}</ul>
          <p className="border-s-4 border-warm-gold bg-ivory p-3 text-sm"><T b={f.gccNote as Bi} ctx={ctx} /></p>
        </Card>
      </div>
      <Card><H3>{L === "ar" ? "النطاق الجذري مقابل النطاق الفرعي" : "Root domain vs subdomain"}</H3><p><T b={f.rootDomainNote as Bi} ctx={ctx} /></p></Card>
      <div>
        <H3>{L === "ar" ? "مسرد المنهجية" : "Methodology glossary"}</H3>
        <dl className="grid gap-3 md:grid-cols-2">{f.glossary.map((g) => (<Card key={g.term.en}><dt className="font-semibold text-forest">{g.term[L]}</dt><dd className="mt-1 text-sm">{g.def[L]}</dd></Card>))}</dl>
      </div>
    </div>
  );
}
export function DigitalAssets({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const a = data.digitalAssets;
  return (
    <div>
      <H3>{L === "ar" ? "دليل الأصول الرقمية" : "Digital asset directory"}</H3>
      <p className="mb-5 max-w-4xl text-sm text-graphite/80"><T b={a.verificationNote as Bi} ctx={ctx} /></p>
      <div className="grid gap-6 md:grid-cols-2">
        {a.groups.map((g) => (
          <Card key={g.id}>
            <h4 className="font-semibold text-forest">{g[L]}</h4>
            <ul className="mt-3 grid gap-2 text-sm">{a.assets.filter((x) => x.group === g.id).map((x) => <li key={x.id}><SourceLink href={x.url} locale={L}>{x.label[L]}</SourceLink></li>)}</ul>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Technical SEO & SEMrush ---------------- */
const IMPL: Record<string, Bi> = {
  render: B("Determines whether Arabic content can be discovered and indexed at all.", "تحدد ما إذا كان المحتوى العربي قابلاً للاكتشاف والفهرسة أصلاً."),
  intl: B("Wrong language signals can send Arabic users to the wrong page or hide Arabic pages.", "قد تؤدي إشارات اللغة الخاطئة إلى توجيه المستخدم العربي إلى صفحة خاطئة أو إخفاء الصفحات العربية."),
  index: B("Controls what search engines can find and how reliably.", "تتحكم فيما يمكن لمحركات البحث إيجاده ومدى موثوقيته."),
  struct: B("Helps search and AI systems interpret entities, content and breadcrumbs.", "تساعد محركات البحث وأنظمة الذكاء الاصطناعي على تفسير الكيانات والمحتوى ومسارات التنقل."),
  perf: B("Slow mobile pages reduce engagement and conversion from paid traffic.", "الصفحات البطيئة على الجوال تقلل التفاعل والتحويل من الزيارات المدفوعة."),
  conv: B("Friction between interest and consultation lowers qualified lead rate.", "العوائق بين الاهتمام والاستشارة تخفض معدل العملاء المؤهلين."),
  uat: B("Staging content, if public, can dilute or confuse indexation; only a check is proposed.", "قد يخلط محتوى بيئة الاختبار، إن كان عاماً، الفهرسة؛ ويُقترح فحصه فقط."),
};
export function TechnicalSeoTable({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const s = data.technicalSeo;
  return (
    <div className="grid gap-6">
      <Card><p className="text-sm"><T b={s.reportedStack as Bi} ctx={ctx} /></p><div className="mt-3"><EvidenceBadge status="user-observation" locale={L} /></div></Card>
      <div className="grid gap-4 lg:grid-cols-2">
        {s.areas.map((a) => (
          <Card key={a.id}>
            <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-display text-xl text-forest"><T b={a.area as Bi} ctx={ctx} /></h3><EvidenceBadge status="pending" locale={L} /></div>
            <dl className="mt-3 grid gap-2 text-sm">
              <div><dt className="font-semibold">{t(L, "finding.evidence")}</dt><dd>{L === "ar" ? "لم تُجمع أدلة بعد" : "No evidence collected yet"}</dd></div>
              <div><dt className="font-semibold">{L === "ar" ? "السلوك المرصود" : "Observed behaviour"}</dt><dd>{L === "ar" ? "لم يُختبر" : "Not tested"}</dd></div>
              <div><dt className="font-semibold">{t(L, "finding.implication")}</dt><dd><T b={IMPL[a.id]} ctx={nb(ctx)} /></dd></div>
              <div><dt className="font-semibold">{L === "ar" ? "الإجراء الموصى به" : "Recommended action"}</dt><dd><T b={a.check as Bi} ctx={nb(ctx)} /></dd></div>
              <div className="flex flex-wrap items-center gap-3"><dt className="font-semibold">{t(L, "finding.priority")}:</dt><dd>{t(L, `finding.${a.priority}`)}</dd><Link href={lhref(L, a.link)} className="ms-auto underline underline-offset-4">{pageTitle(a.link)[L]} →</Link></div>
            </dl>
          </Card>
        ))}
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold">{L === "ar" ? "روابط مرشحة للاختبار (ليست نقاط نهاية مؤكدة)" : "Candidate URLs to test (not confirmed valid endpoints)"}</p>
        <ul className="grid gap-1 text-sm sm:grid-cols-2">{s.candidateUrls.map((u) => <li key={u} dir="ltr" className="text-start"><SourceLink href={u} locale={L}>{u.replace("https://", "")}</SourceLink></li>)}</ul>
        <p className="mt-3 text-sm">{L === "ar" ? "مرجع بيئة الاختبار التاريخي: " : "Historical UAT reference: "}<span dir="ltr">{s.uatReference}</span></p>
        <p className="mt-3 text-sm text-graphite/80"><T b={s.noClaims as Bi} ctx={ctx} /></p>
      </div>
    </div>
  );
}
export function SemrushModule({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const s = data.semrush;
  return (
    <div className="grid gap-5">
      <H3>{L === "ar" ? "وحدة تحليل SEMrush" : "SEMrush intelligence module"}</H3>
      <div className="border-2 border-dashed border-warm-gold bg-white p-6"><p className="font-display text-2xl text-forest">{t(L, "common.awaiting")}</p><p className="mt-2 text-[15px]"><T b={s.awaiting as Bi} ctx={ctx} /></p><div className="mt-3"><EvidenceBadge status="pending" locale={L} /></div></div>
      <Card><p className="mb-2 text-sm font-semibold">{L === "ar" ? "نطاقات البحث المتوقعة" : "Expected research scopes"}</p><ul className="flex flex-wrap gap-2 text-sm">{s.scopes.map((x) => <li key={x} className="border border-warm-grey px-3 py-1">{x}</li>)}</ul></Card>
      <div className="table-wrap thin-border bg-white" role="region" tabIndex={0} aria-label="SEMrush">
        <table className="w-full min-w-[30rem] text-[15px]"><thead className="bg-forest text-ivory"><tr><th className="px-4 py-3 text-start">{L === "ar" ? "المقياس المتوقع" : "Expected metric"}</th>{s.scopes.slice(0, 3).map((x) => <th key={x} className="px-4 py-3 text-start">{x}</th>)}<th className="px-4 py-3 text-start">…</th></tr></thead>
          <tbody>{s.metrics.map((m) => (<tr key={m.en} className="border-t border-warm-grey"><th scope="row" className="px-4 py-2 text-start font-medium">{m[L]}</th>{[0, 1, 2, 3].map((k) => <td key={k} className="px-4 py-2 text-graphite/60">{t(L, "common.awaiting")}</td>)}</tr>))}</tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- Competitors ---------------- */
export function CompetitorMatrix({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const c = data.competitors;
  const brandRows = data.keywords.filter((k) => k.brand);
  const NA = L === "ar" ? "لم تُقيَّم بعد" : "Not yet assessed";
  const singhaObs: Record<string, Bi> = {
    "International languages": B("Thai and English residential sites; historical Chinese site (see asset directory)", "موقعان سكنيان بالتايلاندية والإنجليزية؛ وموقع صيني تاريخي (انظر دليل الأصول)"),
    "Arabic content": B("No Arabic ads in the reviewed Meta sample; website not yet checked", "لا إعلانات عربية في عيّنة ميتا المراجَعة؛ والموقع لم يُفحص بعد"),
    "Paid advertising": B("110 Meta results (not unique creatives); 64 Google creatives reported", "110 نتائج في ميتا (وليست إعلانات فريدة)؛ و64 إعلاناً إبداعياً في جوجل أُبلغ عنها"),
    "Search demand (brand)": B("Brand and project ranges — see below", "نطاقات العلامة والمشاريع — انظر أدناه"),
  };
  return (
    <div className="grid gap-8">
      <p className="max-w-4xl border-s-4 border-warm-gold bg-white p-4 text-sm"><T b={c.note as Bi} ctx={ctx} /></p>
      <div className="table-wrap thin-border bg-white" role="region" tabIndex={0} aria-label={L === "ar" ? "مصفوفة المقارنة" : "Comparison matrix"}>
        <table className="w-full min-w-[40rem] text-[15px]">
          <caption className="sr-only">{L === "ar" ? "مصفوفة المقارنة" : "Comparison matrix"}</caption>
          <thead className="bg-forest text-ivory"><tr><th className="px-4 py-3 text-start">{L === "ar" ? "البعد" : "Dimension"}</th><th className="px-4 py-3 text-start">Singha Estate</th><th className="px-4 py-3 text-start">{L === "ar" ? "المقارنات المرجعية" : "Benchmarks"}</th></tr></thead>
          <tbody>
            {c.dimensions.map((d) => (
              <tr key={d.en} className="border-t border-warm-grey align-top">
                <th scope="row" className="px-4 py-3 text-start font-medium">{d[L]}</th>
                <td className="px-4 py-3">{singhaObs[d.en] ? singhaObs[d.en][L] : <span className="text-graphite/60">{NA}</span>}</td>
                <td className="px-4 py-3">{d.en === "Search demand (brand)" ? (L === "ar" ? "نطاقات بحث العلامات — انظر أدناه" : "Brand-search ranges — see below") : <span className="text-graphite/60">{NA}</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <H3>{L === "ar" ? "مطوّرو المقارنة" : "Developer benchmarks"}</H3>
          <ul className="grid gap-2 text-sm">{c.developers.map((d) => <li key={d.name}><SourceLink href={d.url} locale={L}>{d.name}</SourceLink></li>)}</ul>
          <p className="mt-4 text-sm font-semibold">{L === "ar" ? "مشاريع مرجعية" : "Property-level references"}</p>
          <p className="mt-1 text-sm" dir="ltr" style={{ textAlign: "start" }}>{c.properties.join(" · ")}</p>
        </Card>
        <Card>
          <H3>{L === "ar" ? "نطاقات بحث العلامات (عالمياً)" : "Brand search ranges (worldwide)"}</H3>
          <div className="table-wrap" role="region" tabIndex={0} aria-label="Brand ranges">
            <table className="w-full min-w-[22rem] text-sm"><thead><tr className="text-start"><th className="py-2 text-start">{L === "ar" ? "العلامة" : "Brand"}</th><th className="py-2 text-start">{L === "ar" ? "النوع" : "Type"}</th><th className="py-2 text-start">{L === "ar" ? "النطاق" : "Range"}</th></tr></thead>
              <tbody>{brandRows.map((r) => (<tr key={r.id} className="border-t border-warm-grey"><th scope="row" className="py-1.5 text-start font-normal" dir="ltr" style={{ textAlign: "start" }}>{r.keyword}</th><td className="py-1.5">{r.brandType === "singha" ? "Singha" : L === "ar" ? "مرجع" : "Benchmark"}</td><td className="py-1.5"><span className="num">{r.volume}</span></td></tr>))}</tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-graphite/70">{L === "ar" ? "نطاقات مخطط الكلمات (1 ديسمبر 2026). وليست تصنيفاً." : "Keyword Planner buckets (1 Dec 2026). Not a ranking."}</p>
        </Card>
      </div>
    </div>
  );
}

/* ---------------- Meta, Google, social ---------------- */
export function MetaOverview({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const m = data.metaAds;
  return (
    <div className="grid gap-10">
      <section><Eyebrow>1 · {L === "ar" ? "نظرة تنفيذية" : "Executive overview"}</Eyebrow>
        <div className="mt-3 grid gap-4 md:grid-cols-[18rem_1fr]">
          <Card><p className="font-display num text-6xl text-forest">110</p><p className="mt-1 text-sm font-semibold">{L === "ar" ? "نتائج بحث نشطة معروضة" : "Displayed active search results"}</p><p className="mt-2 text-xs">{t(L, "common.observed")}: <span className="num">4 Dec 2026</span></p><div className="mt-2"><EvidenceBadge status="user-observation" locale={L} /></div></Card>
          <Card><p className="text-[15px]">{L === "ar" ? "العبارة «Singha Estate» (مطابقة تامة)، الموقع: تايلاند، الإعلانات النشطة." : "Exact phrase “Singha Estate”, location Thailand, active ads."}</p>
            <p className="mt-3 border-s-4 border-warm-gold bg-ivory p-3 text-sm">{L === "ar" ? "110 هي نتائج بحث معروضة؛ وليست بالضرورة 110 إعلاناً إبداعياً فريداً أو 110 حملة، فقد تتشارك عدة إعلانات الأصول والنصوص نفسها." : "110 is a count of displayed search results — not necessarily 110 unique creatives or campaigns. Several ads may share identical creative assets and text."}</p>
            <p className="mt-3 text-sm"><SourceLink href={m.sourceUrl} locale={L}>Meta Ads Library — TH</SourceLink></p></Card>
        </div></section>
      <section><Eyebrow>2–3 · {L === "ar" ? "الصيغ الإبداعية المرصودة" : "Observed creative formats"}</Eyebrow>
        <ul className="mt-3 flex flex-wrap gap-2 text-sm">{m.formats.map((f) => <li key={f.en} className="border border-warm-gold bg-white px-3 py-1.5">{f[L]}</li>)}</ul>
        <p className="mt-3 text-xs text-graphite/70">{L === "ar" ? "لا تُعرض لقطات الإعلانات هنا إلا من مكتبة الأدلة المحمية بعد توفر الملفات المصدرية." : "Ad screenshots appear only via the protected evidence library once source files are present."}</p></section>
      <section><Eyebrow>4 · {L === "ar" ? "تحليل اللغة" : "Language analysis"}</Eyebrow><p className="mt-2 max-w-4xl"><T b={m.languageNotes as Bi} ctx={ctx} /></p><p className="mt-3 max-w-4xl text-sm"><T b={m.geoNote as Bi} ctx={ctx} /></p></section>
      <section><Eyebrow>5 · {L === "ar" ? "تحليل ترويج المشاريع" : "Project promotion analysis"}</Eyebrow>
        <p className="mt-2 text-sm">{L === "ar" ? "المشاريع المرصودة:" : "Projects observed:"} <span dir="ltr">{m.projects.join(" · ")}</span></p>
        <ul className="mt-3 flex flex-wrap gap-2 text-sm">{m.promoApproach.map((f) => <li key={f.en} className="border border-warm-grey bg-white px-3 py-1.5">{f[L]}</li>)}</ul>
        <p className="mt-3 text-sm text-graphite/80"><T b={m.periodNote as Bi} ctx={ctx} /></p></section>
      <section><Eyebrow>6–7 · {L === "ar" ? "الدعوات إلى اتخاذ إجراء وصفحات الهبوط" : "CTA and landing-page observations"}</Eyebrow>
        <p className="mt-2 max-w-4xl text-[15px]">{L === "ar" ? "رُصدت دعوات لجمع العملاء المحتملين. ولم يُصنَّف نص الدعوات ولا صفحات الهبوط الوجهة بعد: بانتظار ملفات المصدر." : "Lead-generation CTAs were observed. CTA wording and destination landing pages have not yet been classified — awaiting source files."}</p></section>
      <section><Eyebrow>8 · {L === "ar" ? "فرصة التوطين الدولي" : "International localisation opportunity"}</Eyebrow>
        <p className="mt-2 max-w-4xl text-[15px]">{L === "ar" ? "الاستفادة من القدرة الإبداعية القائمة لبناء طبقة تواصل عربية للمستثمر، لا بترجمة الإعلانات التايلاندية بل بتطويرها وفق دوافع المستثمر وأسئلته وثقته القانونية." : "Leverage existing creative production to build a dedicated Arabic investor communication layer — not by translating Thai ads, but by developing content around investor motivations, purchase questions, cultural relevance and legal confidence."}</p></section>
      <section><Eyebrow>9 · {L === "ar" ? "مراجعة الامتثال" : "Compliance review"}</Eyebrow><p className="mt-2 max-w-4xl text-[15px]"><T b={m.policyNote as Bi} ctx={ctx} /></p><div className="mt-2"><EvidenceBadge status="pending" locale={L} /></div></section>
      <section><Eyebrow>{L === "ar" ? "بحث جغرافي إضافي" : "Additional geographic research"}</Eyebrow>
        <ul className="mt-3 flex flex-wrap gap-3 text-sm">{m.geoLinks.map((g) => <li key={g.code} className="thin-border bg-white px-3 py-2"><SourceLink href={g.href} locale={L}>{g.label[L]} ({g.code})</SourceLink></li>)}</ul>
        <p className="mt-4 text-xs text-graphite/70">{L === "ar" ? "غير معروض عمداً (لا بيانات): الإنفاق، الميزانيات، CTR، CPA، ROAS، حجم التحويلات، الاستهداف، هيكل الحساب، الأداء." : "Deliberately not shown (no data): spend, budgets, CTR, CPA, ROAS, conversion volume, targeting, account structure, performance."}</p></section>
    </div>
  );
}
export function CreativeConcepts({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  return (
    <div>
      <H3>{L === "ar" ? "مفاهيم إبداعية عربية مقترحة" : "Proposed Arabic creative concepts"}</H3>
      <p className="mb-5 border-s-4 border-warm-gold bg-white p-3 text-sm">{L === "ar" ? "جميع الأمثلة مفاهيم إبداعية مقترحة وليست إعلانات معتمدة أو منشورة، ولا تستخدم أي أصول عقارية غير مرخَّصة." : "All examples are proposed creative concepts — not approved or published ads — and use no unauthorised property assets."}</p>
      <div className="grid gap-5">
        {data.metaAds.creativeConcepts.map((c, i) => (
          <article key={c.id} className="thin-border bg-white">
            <header className="flex flex-wrap items-center justify-between gap-2 bg-forest px-5 py-3 text-ivory"><h4 className="font-display text-lg"><span className="num me-2 text-gold">{i + 1}</span>{c.title[L]}</h4><span className="text-[11px] uppercase tracking-wider text-gold">{t(L, "common.concept")}</span></header>
            <div className="grid md:grid-cols-2">
              <div className="p-5" lang="en" dir="ltr"><p className="tracking-eyebrow mb-2 text-[11px] font-semibold text-gold-ink">EN</p><p className="text-[17px]">{c.en}</p><p className="mt-3 inline-block border border-forest px-3 py-1 text-sm">{c.ctaEn}</p></div>
              <div className="border-warm-grey p-5 md:border-s" lang="ar" dir="rtl"><p className="mb-2 text-[11px] font-semibold text-gold-ink">AR</p><p className="text-[17px] leading-loose">{c.ar}</p><p className="mt-3 inline-block border border-forest px-3 py-1 text-sm">{c.ctaAr}</p></div>
            </div>
            <footer className="border-t border-warm-grey px-5 py-2 text-sm"><Link href={lhref(L, c.href)} className="underline underline-offset-4">{pageTitle(c.href)[L]} →</Link></footer>
          </article>
        ))}
      </div>
    </div>
  );
}
export function GoogleAdsStatus({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const g = data.googleAds;
  return (
    <div className="grid gap-8">
      <div className="grid gap-4 md:grid-cols-2">
        {g.reported.map((r) => (<Card key={r.id}><p className="font-display num text-5xl text-forest">{r.value}</p><p className="mt-1 font-semibold"><T b={r.label as Bi} ctx={ctx} /></p><p className="mt-2 text-sm"><T b={r.note as Bi} ctx={ctx} /></p><div className="mt-3"><EvidenceBadge status={r.status as "user-observation" | "pending"} locale={L} /></div></Card>))}
      </div>
      <Card>
        <H3>{L === "ar" ? "التصنيف المطلوب (بانتظار الأدلة)" : "Classification required (awaiting evidence)"}</H3>
        <ul className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">{g.awaitingClassification.map((x) => <li key={x} className="border border-dashed border-warm-grey px-3 py-2">{x} — <span className="text-graphite/60">{t(L, "common.awaiting")}</span></li>)}</ul>
      </Card>
      <p className="text-sm"><T b={g.limits as Bi} ctx={ctx} /></p>
      <ul className="flex flex-wrap gap-4 text-sm"><li><SourceLink href={g.sourceUrl} locale={L}>Ads Transparency Center</SourceLink></li><li><SourceLink href={g.domainSearch} locale={L}>singhaestate.co.th · TH</SourceLink></li></ul>
      <Card>
        <p className="text-sm font-semibold">{L === "ar" ? "إطار الحملات الموصى به (مبدئي)" : "Recommended campaign framework (preliminary)"}</p>
        <p className="mt-1 text-sm">{L === "ar" ? "يُحدَّد بعد استكمال التصنيف وتأكيد النطاق والمحفظة." : "Defined only after classification is complete and scope and portfolio are confirmed."}</p>
        <p className="mt-3 flex flex-wrap gap-4 text-sm">{["intelligence/search-demand", "opportunity/gcc-audience", "strategy/paid-media", "strategy/conversion", "strategy/tracking-crm"].map((s) => <Link key={s} href={lhref(L, s)} className="underline underline-offset-4">{pageTitle(s)[L]}</Link>)}</p>
      </Card>
    </div>
  );
}
export function SocialChannels({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const ids = ["li", "fb", "ig", "yt", "tt", "line"];
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {data.digitalAssets.assets.filter((a) => ids.includes(a.id)).map((a) => (
        <li key={a.id}><Card><p className="font-semibold text-forest">{a.label[L]}</p><p className="mt-1 text-sm"><SourceLink href={a.url} locale={L}>{a.url.replace(/^https:\/\/(www\.)?/, "")}</SourceLink></p><p className="mt-2 text-xs text-graphite/70">{t(L, "common.awaiting")} ({L === "ar" ? "مقاييس الجمهور" : "audience metrics"})</p></Card></li>
      ))}
    </ul>
  );
}
export function GccInterpretation({ ctx }: { ctx: Ctx }) {
  return <Card><H3>{ctx.locale === "ar" ? "التفسير الاستراتيجي" : "Strategic interpretation"}</H3><p className="text-[17px]"><T b={data.gccMarkets.interpretation as Bi} ctx={ctx} /></p><p className="mt-3 text-sm text-graphite/80"><T b={data.gccMarkets.note as Bi} ctx={ctx} /></p></Card>;
}

/* ---------------- Personas ---------------- */
export function BuyerPersonas({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const p = data.personas;
  return (
    <div className="grid gap-4">
      <p className="max-w-4xl border-s-4 border-warm-gold bg-white p-4 text-sm"><T b={p.note as Bi} ctx={ctx} /></p>
      {p.personas.map((x, i) => (
        <details key={x.id} className="thin-border group bg-white" open={i === 0}>
          <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3 px-5 py-4"><span className="font-display text-xl text-forest"><span className="num me-3 text-gold-ink">{i + 1}</span><T b={x.name as Bi} ctx={nb(ctx)} /></span><EvidenceBadge status="hypothesis" locale={L} /></summary>
          <div className="grid gap-6 border-t border-warm-grey p-5 md:grid-cols-2 xl:grid-cols-4">
            <div><Eyebrow>{L === "ar" ? "الدوافع" : "Motivations"}</Eyebrow><ul className="mt-2 list-disc ps-5 text-sm">{x.motivations.map((m, k) => <li key={k}><T b={m as Bi} ctx={ctx} /></li>)}</ul></div>
            <div><Eyebrow>{L === "ar" ? "الأسئلة والاعتراضات" : "Questions & objections"}</Eyebrow><ul className="mt-2 list-disc ps-5 text-sm">{x.questions.map((m, k) => <li key={k}><T b={m as Bi} ctx={ctx} /></li>)}</ul></div>
            <div><Eyebrow>{L === "ar" ? "القنوات المناسبة" : "Relevant channels"}</Eyebrow><ul className="mt-2 list-disc ps-5 text-sm">{x.channels.map((m) => <li key={m}>{m}</li>)}</ul></div>
            <div><Eyebrow>{L === "ar" ? "ملاءمة العقار" : "Potential property fit"}</Eyebrow><p className="mt-2 text-sm">{x.fit}</p><Eyebrow>{L === "ar" ? "أسئلة التأهيل" : "Qualification questions"}</Eyebrow><ul className="mt-2 list-disc ps-5 text-sm">{p.qualification.map((q, k) => <li key={k}>{(q as Bi)[L]}</li>)}</ul></div>
          </div>
          <p className="border-t border-warm-grey px-5 py-3 text-sm">{L === "ar" ? "رحلة التحويل المقترحة: " : "Proposed journey: "}<Link href={lhref(L, "investor-experience/guides")} className="underline underline-offset-4">{pageTitle("investor-experience/guides")[L]}</Link> → <Link href={lhref(L, "investor-experience/properties/the-extro")} className="underline underline-offset-4">{pageTitle("investor-experience/properties/the-extro")[L]}</Link> → <Link href={lhref(L, "investor-experience/consultation")} className="underline underline-offset-4">{pageTitle("investor-experience/consultation")[L]}</Link> · {t(L, "common.status")}: {t(L, "status.hypothesis")}</p>
        </details>
      ))}
    </div>
  );
}

/* ---------------- Legal / ownership ---------------- */
export function OwnershipHeadline({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  return (
    <div className="bg-forest p-6 text-ivory md:p-10">
      <h2 className="font-display text-3xl md:text-5xl">{L === "ar" ? "حصة الملكية الأجنبية في المبنى 49%، وملكية وحدتك السكنية يمكن أن تكون كاملة بنسبة 100%." : <>49% of the Condominium.<br />100% of Your Individual Unit.</>}</h2>
      <p className="mt-5 max-w-4xl text-lg text-ivory/85">{L === "ar"
        ? "تتعلق نسبة 49% بالمساحة الإجمالية للوحدات المسموح بتملكها من قبل الأجانب داخل المشروع السكني المسجل، ولا تعني أن المستثمر الأجنبي يمتلك 49% فقط من وحدته السكنية. ويمكن للمشتري الأجنبي المؤهل تملك كامل الوحدة باسمه الخاص، وفقاً للقوانين السارية والحصة المتاحة للملكية الأجنبية."
        : "The foreign ownership quota applies to the aggregate area of condominium units within the registered development, rather than the percentage of an individual unit a foreign buyer may own. An eligible foreign buyer may own 100% of their individual unit, subject to applicable Thai law and the available foreign ownership quota."}</p>
      {ctx.bilingual && <p className="bi-sec" lang={L === "en" ? "ar" : "en"} dir={L === "en" ? "rtl" : "ltr"}>{L === "en" ? "حصة الملكية الأجنبية في المبنى 49%، وملكية وحدتك السكنية يمكن أن تكون كاملة بنسبة 100%." : "49% of the Condominium. 100% of Your Individual Unit."}</p>}
    </div>
  );
}
export function LTRCard({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const items = [["USD 1M", "ltr.assets"], ["USD 500K", "ltr.invest"], [L === "ar" ? "حتى 10 سنوات" : "Up to 10 Years", "ltr.duration"], ["2025", "ltr.framework"]];
  return (
    <div>
      <div className="grid gap-px bg-warm-grey sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([v, k]) => (<div key={k} className="bg-white p-6"><p className="font-display num text-4xl text-forest">{v}</p><p className="mt-2 text-sm font-semibold">{t(L, k)}</p></div>))}
      </div>
      <p className="mt-3 text-xs text-graphite/70">{L === "ar" ? "فئة المواطنين العالميين الأثرياء — معايير 2025 المنقّحة (تاريخية). يلزم التحقق من المتطلبات الحالية في مصادر مجلس الاستثمار الرسمية." : "Wealthy Global Citizens category — 2025 revised criteria (historical). Current requirements must be verified on official BOI sources."} <EvidenceBadge status="historical" locale={L} className="ms-2" /></p>
    </div>
  );
}
export function LTRDistinctions({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const items = [
    B("Buying property does not automatically grant residence.", "شراء العقار لا يمنح إقامة تلقائياً."),
    B("Buying property does not automatically grant an LTR Visa.", "شراء العقار لا يمنح تأشيرة LTR تلقائياً."),
    B("A USD 500,000 property purchase alone is not sufficient to establish eligibility.", "شراء عقار بقيمة 500 ألف دولار وحده لا يكفي لإثبات الأهلية."),
    B("LTR is not citizenship.", "LTR ليست جنسية."),
    B("LTR is not permanent residency.", "LTR ليست إقامة دائمة."),
    B("The 2025 LTR revisions did not create the 49% condominium quota.", "تعديلات LTR لعام 2025 لم تُنشئ حصة 49% في الكوندومينيوم."),
  ];
  return (
    <Card>
      <H3>{L === "ar" ? "فروق قانونية مهمة" : "Important legal distinctions"}</H3>
      <ul className="grid gap-2 sm:grid-cols-2">{items.map((i, k) => <li key={k} className="flex gap-3 text-[15px]"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#9a4b2a]" /><T b={i} ctx={ctx} /></li>)}</ul>
      <p className="mt-4 text-sm text-graphite/80">{L === "ar" ? "يُطلب من المشتري تلبية معايير الأهلية الأخرى، ومنها التغطية الصحية (يلزم التحقق)." : "Other eligibility conditions still apply, including health coverage (to be verified)."}</p>
    </Card>
  );
}

/* ---------------- Expansion / architecture ---------------- */
export function FutureArchitecture({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const tree: [string, string][] = [
    ["/ar/properties/", ""], ["/ar/properties/condominiums/", ""], ["/ar/properties/luxury-residences/", ""], ["/ar/properties/the-extro/", ""],
    ["/ar/investor-guide/", ""], ["/ar/investor-guide/foreign-ownership/", ""], ["/ar/investor-guide/foreign-quota/", ""], ["/ar/investor-guide/freehold-leasehold/", ""],
    ["/ar/residency/", ""], ["/ar/residency/ltr-visa/", ""], ["/ar/residency/2025-updates/", ""],
    ["/ar/buying-process/", ""], ["/ar/buying-process/funds-transfer/", ""], ["/ar/buying-process/documents/", ""], ["/ar/buying-process/taxes/", ""],
    ["/ar/lifestyle/bangkok/", ""], ["/ar/lifestyle/prime-locations/", ""], ["/ar/consultation/", ""],
  ];
  const markets = ["saudi-arabia", "uae", "qatar", "kuwait", "bahrain", "oman"];
  return (
    <div className="grid gap-8">
      <Card>
        <H3>{L === "ar" ? "البنية العامة العربية المقترحة" : "Proposed public Arabic architecture"}</H3>
        <p className="text-sm">{L === "ar" ? "الجذر المقترح (رهناً بموافقة سينغا إستيت):" : "Proposed root (subject to Singha Estate approval):"} <code dir="ltr" className="bg-ivory px-1.5">residential.singhaestate.co.th/ar/</code></p>
        <ul className="mt-4 grid gap-1 sm:grid-cols-2" dir="ltr">{tree.map(([p]) => <li key={p} className="text-start"><code className="text-[13px]">{p}</code></li>)}</ul>
        <p className="mt-4 text-sm text-graphite/80">{L === "ar" ? "تُنفَّذ بنية إنجليزية مكافئة عند الاقتضاء. ولا يُنفَّذ شيء من هذه المسارات على النطاق الفعلي لسينغا إستيت." : "An equivalent English architecture would be built where appropriate. None of these routes is implemented on the real Singha Estate domain."}</p>
      </Card>
      <Card>
        <H3>{L === "ar" ? "صفحات الأسواق الخليجية المستقبلية" : "Potential future GCC market pages"}</H3>
        <ul className="flex flex-wrap gap-2" dir="ltr">{markets.map((m) => <li key={m}><code className="border border-warm-grey bg-ivory px-2 py-1 text-[13px]">/ar/markets/{m}/</code></li>)}</ul>
        <ul className="mt-4 list-disc ps-5 text-sm">
          <li>{L === "ar" ? "لا تُنشر صفحة دولة إلا عند وجود محتوى متمايز حقيقي." : "Publish a country page only when genuinely differentiated content exists."}</li>
          <li>{L === "ar" ? "تتناول أسئلة المستثمر الخاصة بالدولة وسلوك البحث المُتحقَّق منه والعملة والمصارف والأهلية النظامية والعقارات المناسبة وتوقعات التواصل." : "Address country-specific investor questions, verified search behaviour, currency, banking, legal eligibility, relevant property and communication expectations."}</li>
          <li>{L === "ar" ? "لا صفحات بوابة مكررة ولا استبدال أسماء الدول في نص متطابق." : "No duplicate doorway pages and no country-name substitution in identical content."}</li>
        </ul>
      </Card>
    </div>
  );
}
export function ExpansionMarkets({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const s = data.strategy;
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card><H3>{L === "ar" ? "أسواق مستقبلية محتملة" : "Potential future audiences"}</H3><ul className="list-disc ps-5 text-[15px]">{s.expansionMarkets.map((m) => <li key={m.en}>{(m as Bi)[L]}</li>)}</ul><p className="mt-3 text-sm text-graphite/80">{L === "ar" ? "ليست ضمن نطاق مرحلة الخليج الأولى، ولا يضمن نجاح تجربة الخليج النجاح في أسواق أخرى." : "Not part of the initial GCC scope; GCC pilot success does not automatically guarantee success elsewhere."}</p></Card>
      <Card><H3>{L === "ar" ? "ما يلزم لكل سوق" : "Required for each market"}</H3><ol className="list-decimal ps-5 text-[15px]">{s.expansionRequirements.map((m) => <li key={m.en}>{(m as Bi)[L]}</li>)}</ol></Card>
    </div>
  );
}

/* ---------------- Tracking & roadmap ---------------- */
export function TrackingArchitecture({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const s = data.strategy;
  return (
    <div className="grid gap-10">
      <div>
        <H3>{L === "ar" ? "سلسلة القياس المقترحة" : "Proposed measurement chain"}</H3>
        <ol className="flex flex-wrap items-center gap-y-2">{s.measurementChain.map((m, i) => (<li key={m} className="flex items-center"><span className="thin-border bg-white px-3 py-2 text-sm" dir="ltr">{m}</span>{i < s.measurementChain.length - 1 && <ArrowRight size={14} aria-hidden className="mx-1 text-gold-ink rtl:rotate-180" />}</li>))}</ol>
      </div>
      <div>
        <H3>{L === "ar" ? "توثيق الأحداث" : "Event documentation"}</H3>
        <div className="table-wrap thin-border bg-white" role="region" tabIndex={0} aria-label="Events">
          <table className="w-full min-w-[56rem] text-[14px]">
            <thead className="bg-forest text-ivory"><tr>{[L === "ar" ? "الحدث" : "Event", t(L, "common.objective"), L === "ar" ? "المُشغِّل" : "Trigger", L === "ar" ? "المعاملات" : "Parameters", L === "ar" ? "الوجهة" : "Destination", L === "ar" ? "تحويل؟" : "Conversion", L === "ar" ? "التحقق" : "Verification"].map((h) => <th key={h} className="px-3 py-3 text-start font-semibold">{h}</th>)}</tr></thead>
            <tbody>{s.events.map((e) => (<tr key={e.name} className="border-t border-warm-grey align-top"><th scope="row" className="px-3 py-2 text-start font-mono text-[13px]" dir="ltr">{e.name}</th><td className="px-3 py-2">{(e.objective as Bi)[L]}</td><td className="px-3 py-2">{e.trigger}</td><td className="px-3 py-2" dir="ltr" style={{ textAlign: "start" }}>{e.params}</td><td className="px-3 py-2">{e.destination}</td><td className="px-3 py-2">{e.conversion}</td><td className="px-3 py-2">{e.verification}</td></tr>))}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-graphite/70 md:hidden">{t(L, "table.scrollHint")}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {s.kpis.map((g) => (<Card key={g.group.en}><Eyebrow>{(g.group as Bi)[L]}</Eyebrow><ul className="mt-2 list-disc ps-5 text-sm" dir="ltr" style={{ textAlign: "start" }}>{g.items.map((i) => <li key={i}>{i}</li>)}</ul></Card>))}
      </div>
      <Card>
        <Eyebrow>{L === "ar" ? "التمييز بين المراحل" : "Distinguish"}</Eyebrow>
        <ol className="mt-2 flex flex-wrap items-center gap-y-2">{s.leadStages.map((m, i) => (<li key={m.en} className="flex items-center"><span className="bg-forest px-3 py-1.5 text-sm text-ivory">{(m as Bi)[L]}</span>{i < s.leadStages.length - 1 && <ArrowRight size={14} aria-hidden className="mx-1 text-gold-ink rtl:rotate-180" />}</li>))}</ol>
        <p className="mt-3 text-sm">{L === "ar" ? "لا تُعادَل قيمة المبيعات المنسوبة بربح المطوّر." : "Attributed sales value is never equated with developer profit."}</p>
      </Card>
    </div>
  );
}
export function Roadmap({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const r = data.strategy.roadmap;
  return (
    <div className="grid gap-8">
      <ol className="grid gap-6 lg:grid-cols-3">
        {r.map((p, i) => (
          <li key={p.id} className="flex flex-col bg-white thin-border">
            <header className={`p-5 ${i === 1 ? "bg-muted-green" : "bg-forest"} text-ivory`}><p className="tracking-eyebrow text-[11px] uppercase text-gold">{t(L, "common.days")} <span className="num">{p.days}</span></p><h3 className="font-display mt-1 text-2xl">{(p.title as Bi)[L]}</h3><p className="mt-2 text-sm text-ivory/80">{t(L, "common.objective")}: {(p.objective as Bi)[L]}</p></header>
            <div className="flex-1 p-5"><p className="tracking-eyebrow mb-2 text-[11px] font-semibold uppercase text-gold-ink">{t(L, "common.tasks")}</p><ul className="grid gap-2 text-[15px]">{p.tasks.map((x, k) => <li key={k} className="flex gap-2"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-warm-gold" />{(x as Bi)[L]}</li>)}</ul></div>
            <footer className="border-t border-warm-grey bg-ivory p-5 text-sm"><strong>{t(L, "common.deliverable")}:</strong> {(p.deliverable as Bi)[L]}</footer>
          </li>
        ))}
      </ol>
      <p className="border-s-4 border-warm-gold bg-white p-4 text-sm"><T b={data.strategy.roadmapNote as Bi} ctx={ctx} /></p>
    </div>
  );
}

/* ---------------- Investor concept ---------------- */
export function InvestorHero({ ctx, slug }: { ctx: Ctx; slug: string }) {
  const L = ctx.locale;
  const home = slug === "investor-experience";
  return (
    <section className="relative isolate -mx-4 -mt-14 overflow-hidden bg-deep text-ivory md:-mx-8 md:-mt-20">
      <ConceptArt variant={home ? 1 : 3} locale={L} className="absolute inset-0 -z-10 opacity-60" label={false} />
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-8 md:py-32">
        <p className="tracking-eyebrow text-xs uppercase text-gold">{L === "ar" ? "سينغا إستيت · مرجع سكني (مفهوم توضيحي)" : "Singha Estate · residential reference (concept)"}</p>
        <h2 className="font-display mt-4 max-w-3xl text-5xl md:text-7xl">{L === "ar" ? "امتلك عنوانك في قلب بانكوك." : "Your Exclusive Address in Bangkok."}</h2>
        <p className="mt-6 max-w-2xl text-lg text-ivory/85">{L === "ar" ? "اكتشف تجربة سكنية راقية في قلب بانكوك، مع إرشادات واضحة حول التملك العقاري وإجراءات الشراء للمستثمرين الدوليين." : "Discover an exceptional residential experience, supported by clear guidance on foreign property ownership and the acquisition process."}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={lhref(L, "investor-experience/properties/the-extro")} className="bg-gold px-6 py-3 font-medium text-forest hover:bg-soft-gold">{L === "ar" ? "استكشف المشروع" : "Explore the Residence"}</Link>
          <Link href={lhref(L, "investor-experience/guides/foreign-ownership")} className="border border-gold px-6 py-3 text-gold hover:bg-gold hover:text-forest">{L === "ar" ? "تعرّف على التملك العقاري للأجانب" : "Understand Foreign Ownership"}</Link>
          <Link href={lhref(L, "investor-experience/consultation")} className="border border-white/40 px-6 py-3 hover:border-gold hover:text-gold">{L === "ar" ? "اطلب استشارة عقارية خاصة" : "Request a Private Consultation"}</Link>
        </div>
        <p className="mt-8 text-xs text-soft-gold">{t(L, "common.conceptImage")} · {t(L, "demo.label")}</p>
      </div>
    </section>
  );
}
export function InvestorHighlights({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const items = [
    [B("Education first", "التثقيف أولاً"), B("Clear guidance on ownership, residence and the buying process — in your language.", "إرشاد واضح حول التملك والإقامة وإجراءات الشراء — بلغتك.")],
    [B("Official sources", "مصادر رسمية"), B("Every legal statement is tied to an official source and a verification date.", "كل عبارة قانونية مرتبطة بمصدر رسمي وتاريخ تحقق.")],
    [B("Private consultation", "استشارة خاصة"), B("A qualified, human next step — not a generic enquiry form.", "خطوة تالية مؤهَّلة وإنسانية — لا مجرد نموذج استفسار عام.")],
  ];
  return <div className="grid gap-4 md:grid-cols-3">{items.map(([a, b]) => <Card key={a.en}><h3 className="font-display text-xl text-forest">{a[L]}</h3><p className="mt-2 text-[15px]">{b[L]}</p></Card>)}</div>;
}
export function PropertyFeature({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  return (
    <article className="thin-border grid bg-white md:grid-cols-2">
      <ConceptArt variant={2} locale={L} className="min-h-72" />
      <div className="p-6 md:p-10">
        <Eyebrow>{L === "ar" ? "شقق سكنية · مرجع تجريبي" : "Condominium · pilot reference"}</Eyebrow>
        <h3 className="font-display mt-2 text-3xl text-forest">THE EXTRO Phayathai–Rangnam</h3>
        <p className="mt-3">{L === "ar" ? "مرجع الشقق السكنية في تجربة الخليج المقترحة، ويخضع للمخزون وحصة الأجانب وموافقة المطوّر." : "The condominium reference for the proposed GCC pilot — subject to inventory, foreign quota and developer approval."}</p>
        <Link href={lhref(L, "investor-experience/properties/the-extro")} className="mt-6 inline-flex items-center gap-2 bg-forest px-5 py-3 text-ivory hover:bg-muted-green">{L === "ar" ? "استكشف المشروع" : "Explore the Residence"} <ArrowRight size={16} aria-hidden className="rtl:rotate-180" /></Link>
      </div>
    </article>
  );
}
export function ExtroIntro({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const facts: [Bi, Bi][] = [
    [B("Developer", "المطوّر"), B("Singha Estate (reference)", "سينغا إستيت (مرجع)")],
    [B("Category", "الفئة"), B("Condominium", "شقق سكنية (كوندومينيوم)")],
    [B("Area", "المنطقة"), B("Phayathai–Rangnam, Bangkok (project name reference)", "فاياثاي–رانغنام، بانكوك (من اسم المشروع)")],
  ];
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_24rem]">
      <div>
        <H3>{L === "ar" ? "مقدمة عن المشروع" : "Property introduction"}</H3>
        <p className="max-w-3xl text-[17px]">{L === "ar" ? "يُعرض THE EXTRO في هذا المفهوم مرجعاً سكنياً لتجربة المستثمر العربي. ولا تُعرض هنا إلا الحقائق المُتحقَّق منها؛ أما المواصفات والأسعار والمخططات والتوفر والعوائد فتُستكمل من مواد المطوّر المعتمدة." : "In this concept THE EXTRO serves as the residential reference for the Arabic investor journey. Only verified facts appear; specifications, prices, floor plans, availability and yields are to be completed from developer-approved materials."}</p>
        <p className="mt-4 border-s-4 border-warm-gold bg-ivory p-3 text-sm">{L === "ar" ? "غير معروض عمداً: الأسعار · المخططات الأرضية · توفر الوحدات · العوائد · مواعيد الإنجاز · توفر حصة الأجانب." : "Deliberately not shown: prices · floor plans · unit availability · yields · completion dates · foreign quota availability."}</p>
      </div>
      <Card><dl className="grid gap-3 text-sm">{facts.map(([k, v]) => (<div key={k.en}><dt className="tracking-eyebrow text-[11px] font-semibold uppercase text-gold-ink">{k[L]}</dt><dd className="mt-0.5">{v[L]}</dd></div>))}
        <div><dt className="tracking-eyebrow text-[11px] font-semibold uppercase text-gold-ink">{L === "ar" ? "مرجع المطوّر" : "Developer reference"}</dt><dd className="mt-0.5"><SourceLink href="https://residential.singhaestate.co.th/en/" locale={L}>residential.singhaestate.co.th</SourceLink></dd></div></dl></Card>
    </div>
  );
}
export function ConceptGallery({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  return (
    <div>
      <H3>{L === "ar" ? "معرض معماري (تصوري)" : "Architectural gallery (conceptual)"}</H3>
      <div className="grid gap-3 md:grid-cols-3">{([1, 2, 3] as const).map((v) => <ConceptArt key={v} variant={v} locale={L} className="aspect-[4/3]" />)}</div>
      <p className="mt-2 text-xs text-graphite/70">{L === "ar" ? "صور تصورية فقط. تُستبدل بصور المطوّر المعتمدة والمرخَّصة عند توفرها." : "Conceptual imagery only — to be replaced with developer-approved, licensed imagery."}</p>
    </div>
  );
}
export function ExtroLocation({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  return (
    <Card>
      <H3>{L === "ar" ? "نظرة على الموقع" : "Location overview"}</H3>
      <p className="max-w-3xl">{L === "ar" ? "تقع منطقة فاياثاي في وسط بانكوك وتخدمها شبكات النقل العام (يُتحقق من التفاصيل مع المطوّر والخرائط الرسمية)." : "Phaya Thai is a central Bangkok district served by public transport (details to be verified with the developer and official maps)."}</p>
      <p className="mt-4"><SourceLink href="https://www.google.com/maps/search/?api=1&query=THE+EXTRO+Phayathai+Rangnam" locale={L}>{L === "ar" ? "ابحث عن THE EXTRO في خرائط جوجل" : "Search THE EXTRO on Google Maps"}</SourceLink></p>
    </Card>
  );
}
export function ConsultationCTA({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-forest p-8 text-ivory"><p className="font-display text-2xl md:text-3xl">{L === "ar" ? "تجربة عقارية أكثر خصوصية، وإرشادات واضحة بلغتك المفضلة." : "A more personal approach, with clear guidance in your preferred language."}</p><Link href={lhref(L, "investor-experience/consultation")} className="bg-gold px-6 py-3 font-medium text-forest hover:bg-soft-gold">{L === "ar" ? "اطلب استشارة عقارية خاصة" : "Request a Private Consultation"}</Link></div>
  );
}

/* ---------------- Partnership / about / methodology ---------------- */
export function ServicesList({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {data.commercial.services.map((s, i) => (
        <li key={s.id} className="thin-border bg-white p-6">
          <p className="tracking-eyebrow text-[11px] font-semibold uppercase text-gold-ink">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="font-display mt-1 text-xl text-forest">{(s.title as Bi)[L]}</h3>
          <dl className="mt-3 grid gap-2 text-sm">
            {([["common.objective", s.objective], ["common.scopeLabel", s.scope], ["common.dependencies", s.dependencies], ["common.success", s.success]] as [string, Bi][]).map(([k, v]) => (<div key={k}><dt className="inline font-semibold">{t(L, k)}: </dt><dd className="inline"><T b={v} ctx={ctx} /></dd></div>))}
          </dl>
        </li>
      ))}
    </ol>
  );
}
export function ResponsibilitySplit({ ctx }: { ctx: Ctx }) {
  return <Card><H3>{ctx.locale === "ar" ? "حدود المسؤولية" : "Responsibility boundaries"}</H3><p><T b={data.profile.notBroker as Bi} ctx={ctx} /></p></Card>;
}
export function PricingFramework({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const c = data.commercial;
  return (
    <div className="grid gap-6">
      <div className="border-2 border-dashed border-warm-gold bg-white p-6 text-center"><p className="font-display text-2xl text-forest">{L === "ar" ? "تُحدَّد الشروط التجارية بعد الاجتماع الاستكشافي." : "Commercial terms to be agreed following the discovery meeting."}</p></div>
      <div className="table-wrap thin-border bg-white" role="region" tabIndex={0} aria-label="Pricing categories">
        <table className="w-full min-w-[28rem] text-[15px]"><thead className="bg-forest text-ivory"><tr><th className="px-4 py-3 text-start">{L === "ar" ? "فئة التسعير" : "Pricing category"}</th><th className="px-4 py-3 text-start">{L === "ar" ? "القيمة" : "Value"}</th></tr></thead>
          <tbody>{c.pricingCategories.map((p) => (<tr key={p.en} className="border-t border-warm-grey"><th scope="row" className="px-4 py-3 text-start font-medium"><T b={p as Bi} ctx={ctx} /></th><td className="px-4 py-3 text-graphite/70">{L === "ar" ? "يُحدَّد لاحقاً" : "To be agreed"}</td></tr>))}</tbody></table>
      </div>
      <p className="max-w-4xl text-sm"><T b={c.pricingNote as Bi} ctx={ctx} /></p>
      <p className="text-xs text-graphite/70">{L === "ar" ? "القيم المعتمدة تُدار في data/commercial-framework.json (حقل prices) — فارغة عمداً." : "Approved values are configured in data/commercial-framework.json (prices) — intentionally empty."}</p>
    </div>
  );
}
export function NextSteps({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const steps = data.commercial.nextSteps;
  return (
    <ol className="flex flex-wrap items-stretch gap-y-3">
      {steps.map((s, i) => (<li key={s.en} className="flex items-center"><div className="thin-border min-w-40 bg-white p-4"><p className="num font-display text-2xl text-gold-ink">{i + 1}</p><p className="text-sm font-semibold">{(s as Bi)[L]}</p></div>{i < steps.length - 1 && <ArrowRight size={18} aria-hidden className="mx-2 text-gold-ink rtl:rotate-180" />}</li>))}
    </ol>
  );
}
export function OpenItems({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const items = [
    B("Original Keyword Planner worldwide export (~500 rows) for independent recount", "تصدير مخطط الكلمات العالمي الأصلي (نحو 500 صف) لإعادة العدّ المستقلة"),
    B("Exact four additional locations in the GCC sample; GCC datasets for Saudi Arabia, UAE, other countries; Thailand and Germany datasets", "المواقع الأربعة الإضافية في عيّنة الخليج؛ وبيانات الخليج للسعودية والإمارات وغيرها؛ وبيانات تايلاند وألمانيا"),
    B("SEMrush screenshots and exports for all scopes", "لقطات وملفات SEMrush لكل النطاقات"),
    B("Ahrefs screenshot file; Google Ads Transparency screenshot; meaning of the number 14", "ملف لقطة Ahrefs؛ ولقطة مركز شفافية Google Ads؛ ومعنى الرقم 14"),
    B("Meta screenshots mapping and policy-removal documentation (Ad Library ID, exact message)", "ربط لقطات ميتا ووثائق الإزالة لأسباب السياسات (معرّف المكتبة ونص الرسالة)"),
    B("Reconciliation of financial figures with audited statements and investor presentations", "مطابقة الأرقام المالية مع القوائم المدققة وعروض المستثمرين"),
    B("Verification of legal texts and LTR current requirements against official sources", "التحقق من النصوص القانونية ومتطلبات LTR الحالية مقابل المصادر الرسمية"),
    B("Singha Estate: approved properties, inventory, foreign quota availability, approved assets and imagery", "سينغا إستيت: العقارات المعتمدة والمخزون وتوفر حصة الأجانب والأصول والصور المعتمدة"),
    B("Consultant decisions: verified contact details, commercial terms, supporting documents for self-reported experience", "قرارات المستشار: بيانات التواصل الموثقة والشروط التجارية والمستندات الداعمة للخبرة المُبلَّغ عنها"),
  ];
  return <Card><H3>{L === "ar" ? "قائمة المعلومات المطلوبة" : "Outstanding information checklist"}</H3><ul className="grid gap-2">{items.map((i, k) => <li key={k} className="flex gap-3 text-[15px]"><span aria-hidden className="mt-1 inline-block h-4 w-4 shrink-0 border border-forest" /><T b={i} ctx={ctx} /></li>)}</ul></Card>;
}
export function PartnershipCTA({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  return (
    <section className="bg-forest p-8 text-ivory md:p-12">
      <h2 className="font-display text-3xl md:text-5xl">{L === "ar" ? "ناقش إطار الشراكة." : "Discuss the Partnership."}</h2>
      <p className="mt-4 max-w-2xl text-ivory/80">{L === "ar" ? "تُحدَّد الشروط التجارية بعد الاجتماع الاستكشافي. التواصل عبر الموقعين الموثّقين." : "Commercial terms follow the discovery meeting. Contact via the verified websites."}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href="https://arabicmarket.asia/" target="_blank" rel="noopener noreferrer" className="bg-gold px-6 py-3 font-medium text-forest hover:bg-soft-gold">arabicmarket.asia</a>
        <a href="https://wadhah.digital/" target="_blank" rel="noopener noreferrer" className="border border-gold px-6 py-3 text-gold hover:bg-gold hover:text-forest">wadhah.digital</a>
      </div>
    </section>
  );
}
export function ProfessionalProfile({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const p = data.profile;
  return (
    <div className="grid gap-10">
      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div>
          <p className="font-display text-4xl text-forest">{p.name}</p>
          <p className="mt-1 text-lg text-gold-ink"><T b={p.title as Bi} ctx={ctx} /></p>
          <ul className="mt-5 grid gap-1 text-[17px]">{p.headline.map((h) => <li key={h.en}><T b={h as Bi} ctx={nb(ctx)} /></li>)}</ul>
          <p className="mt-5 max-w-3xl"><T b={p.arabic as Bi} ctx={ctx} /></p>
        </div>
        <Card><dl className="grid gap-3 text-sm">
          <div><dt className="font-semibold">{L === "ar" ? "الخبرة" : "Experience"}</dt><dd><T b={p.experience as Bi} ctx={nb(ctx)} /></dd></div>
          <div><dt className="font-semibold">{L === "ar" ? "الأسواق" : "Markets"}</dt><dd dir="ltr" style={{ textAlign: "start" }}>{p.markets.join(" · ")}</dd></div>
          <div><dt className="font-semibold">{L === "ar" ? "اللغات" : "Languages"}</dt><dd>{p.languages.map((l) => (l as Bi)[L]).join(" · ")}</dd></div>
          <div><dt className="font-semibold">{L === "ar" ? "المواقع" : "Websites"}</dt><dd className="grid gap-1">{p.sites.map((s) => <SourceLink key={s.href} href={s.href} locale={L}>{s.label}</SourceLink>)}</dd></div>
        </dl></Card>
      </div>
      <div className="border-y border-forest/15 bg-stone/60 p-8 md:p-12">
        <h2 className="font-display text-3xl md:text-5xl">{L === "ar" ? "أبعد من الترجمة. وأبعد من الإعلان." : "Beyond Translation. Beyond Advertising."}</h2>
        <p className="mt-4 max-w-3xl text-forest/80">{L === "ar" ? "تجمع هذه الشراكة بين القدرات التقنية والتسويقية واللغوية والتجارية: ذكاء السوق، وكتابة عربية أصلية، وتثقيف قانوني، وبنية تحويل، وقياس تجاري — بدلاً من خدمة واحدة منفصلة." : "The combination of technical, marketing, linguistic and commercial capability: market intelligence, native Arabic writing, legal education, conversion architecture and commercial measurement — rather than a single isolated service."}</p>
        <p className="mt-4 max-w-3xl text-sm text-forest/65">{L === "ar" ? "أي تواصل مباشر مع المستثمرين أو تنسيق للمبيعات مشروط بالتفويض النظامي والموافقة التعاقدية." : "Any direct investor communication or sales coordination is conditional on legal authorisation and contractual approval."}</p>
      </div>
      <Card><H3>{L === "ar" ? "القدرات" : "Capabilities"}</H3><ul className="flex flex-wrap gap-2 text-sm" dir="ltr">{p.capabilities.map((c) => <li key={c} className="border border-warm-grey bg-ivory px-3 py-1.5">{c}</li>)}</ul></Card>
      <div className="grid gap-4 md:grid-cols-2"><Card><Eyebrow>{L === "ar" ? "ملاحظة عن الخبرة المُبلَّغ عنها" : "Self-reported experience"}</Eyebrow><p className="mt-2 text-sm"><T b={p.selfReported as Bi} ctx={ctx} /></p><div className="mt-2"><EvidenceBadge status="user-observation" locale={L} /></div></Card><ResponsibilitySplit ctx={ctx} /></div>
    </div>
  );
}
export function Methodology({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  const man = researchManifest();
  const statuses = ["verified-official", "user-observation", "third-party", "hypothesis", "pending", "historical", "illustrative"] as const;
  const defs: Record<string, Bi> = {
    "verified-official": B("Confirmed against an official source and date-stamped.", "مؤكد مقابل مصدر رسمي ومؤرَّخ."), "user-observation": B("Observed by the consultant; screenshot or file may be pending.", "رصده المستشار؛ وقد تكون اللقطة أو الملف معلّقة."),
    "third-party": B("Modelled estimate from a third-party tool.", "تقدير نمذجي من أداة طرف ثالث."), hypothesis: B("A strategic hypothesis to test.", "فرضية استراتيجية للاختبار."), pending: B("Needs verification before use.", "تحتاج تحققاً قبل الاستخدام."),
    historical: B("Valid for a past date; not current.", "صالح لتاريخ سابق؛ وليس حالياً."), illustrative: B("A labelled scenario, never a forecast.", "سيناريو موسوم وليس توقعاً."),
  };
  const rules = [
    B("Do not sum overlapping close variants or turn volume ranges into exact demand.", "لا تُجمع المتغيرات المتقاربة المتداخلة ولا تُحوَّل نطاقات الحجم إلى طلب دقيق."),
    B("Search volume is not unique people; top-of-page bids are not CPC; Google Ads competition is not SEO difficulty.", "حجم البحث ليس عدد الأشخاص؛ ومزايدات أعلى الصفحة ليست CPC؛ ومنافسة إعلانات جوجل ليست صعوبة SEO."),
    B("Worldwide English demand is not GCC demand; search behaviour does not prove HNWI status.", "الطلب العالمي بالإنجليزية ليس طلباً خليجياً؛ وسلوك البحث لا يثبت صفة أصحاب الثروات."),
    B("110 Meta results ≠ 110 unique creatives; 64 Google creatives ≠ campaigns; the number 14 is not interpreted.", "110 نتائج في ميتا ≠ 110 إعلاناً فريداً؛ و64 إعلاناً في جوجل ≠ حملات؛ والرقم 14 لا يُفسَّر."),
    B("The five-location sample is not the complete GCC; six markets are proposed, not validated.", "عيّنة المواقع الخمسة ليست الخليج كاملاً؛ والأسواق الستة مقترحة وليست مُتحقَّقاً منها."),
    B("Ahrefs DR is not SEMrush Authority Score; Ahrefs visits are not organic traffic or SEMrush traffic.", "DR من Ahrefs ليس Authority Score من SEMrush؛ وزيارات Ahrefs ليست زيارات عضوية ولا زيارات SEMrush."),
    B("49% is an aggregate quota, never partial ownership of one unit; property purchase does not automatically grant LTR.", "49% حصة إجمالية وليست ملكية جزئية لوحدة؛ وشراء العقار لا يمنح LTR تلقائياً."),
    B("No invented data, prices, yields, availability, performance, case studies, certifications or testimonials.", "لا بيانات أو أسعار أو عوائد أو توفر أو أداء أو دراسات حالة أو شهادات أو توصيات مختلقة."),
  ];
  const kw = data.keywords;
  return (
    <div className="grid gap-12">
      <div><H3>{L === "ar" ? "نظام حالات التحقق" : "Verification status system"}</H3><div className="grid gap-3 md:grid-cols-2">{statuses.map((s) => (<Card key={s}><EvidenceBadge status={s} locale={L} /><p className="mt-2 text-sm"><T b={defs[s]} ctx={ctx} /></p></Card>))}</div></div>
      <div><H3>{L === "ar" ? "قواعد سلامة البيانات" : "Data integrity rules"}</H3><ul className="grid gap-3">{rules.map((r, i) => <li key={i} className="flex gap-3"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-warm-gold" /><T b={r} ctx={ctx} /></li>)}</ul></div>
      <div>
        <H3>{L === "ar" ? "تقرير مطابقة البيانات (ملخص)" : "Data reconciliation report (summary)"}</H3>
        <div className="grid gap-4 md:grid-cols-4">
          {[[kw.length, L === "ar" ? "صفوف كلمات مُفرَّغة" : "Keyword rows transcribed"], [kw.filter((k) => k.scope === "ww").length, L === "ar" ? "عالمي" : "Worldwide"], [kw.filter((k) => k.scope === "gcc").length, L === "ar" ? "عيّنة الخليج" : "GCC sample"], [man.expected.filter((e) => e.present).length + "/" + man.expected.length, L === "ar" ? "ملفات المصدر الموجودة" : "Expected source files present"]].map(([v, l]) => (<Card key={String(l)}><p className="font-display num text-4xl text-forest">{v}</p><p className="mt-1 text-sm">{l}</p></Card>))}
        </div>
        <div className="table-wrap thin-border mt-5 bg-white" role="region" tabIndex={0} aria-label="Research files">
          <table className="w-full min-w-[34rem] text-sm"><thead className="bg-forest text-ivory"><tr><th className="px-4 py-3 text-start">{L === "ar" ? "الملف المتوقع" : "Expected file"}</th><th className="px-4 py-3 text-start">{L === "ar" ? "الوصف" : "Description"}</th><th className="px-4 py-3 text-start">{t(L, "status.pending").length ? (L === "ar" ? "الحالة" : "Status") : ""}</th></tr></thead>
            <tbody>{man.expected.map((e) => (<tr key={e.file} className="border-t border-warm-grey align-top"><th scope="row" className="px-4 py-2 text-start font-mono text-[12px]" dir="ltr">{e.file}</th><td className="px-4 py-2">{e.description}</td><td className="px-4 py-2">{e.present ? (L === "ar" ? "موجود" : "Present") : <span className="text-[#9a4b2a]">{L === "ar" ? "مفقود" : "Missing"}</span>}</td></tr>))}</tbody></table>
        </div>
        <ul className="mt-4 list-disc ps-5 text-sm">{man.unnamed.map((u) => <li key={u}>{u}</li>)}</ul>
        <p className="mt-3 text-sm text-graphite/80">{L === "ar" ? "الملفات الأصلية لا تُعدَّل أبداً. التقارير الكاملة: docs/data-reconciliation-report.md وdocs/link-verification-register.md." : "Original files are never modified. Full reports: docs/data-reconciliation-report.md and docs/link-verification-register.md."}</p>
      </div>
      <Card><H3>{L === "ar" ? "الأمن والخصوصية" : "Security & privacy"}</H3><p className="text-[15px]">{L === "ar" ? "هذا العرض سري: مصادقة من جهة الخادم، وnoindex/nofollow/noarchive، وأصول أدلة محمية خارج المجلدات العامة، ولا أدوات تحليل خارجية، ولا يُرسَل أي بيانات من النماذج التوضيحية." : "This presentation is confidential: server-side authentication, noindex/nofollow/noarchive, evidence assets protected outside public folders, no external analytics, and no data transmitted from demo forms."}</p></Card>
    </div>
  );
}
