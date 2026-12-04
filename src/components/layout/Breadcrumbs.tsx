import Link from "next/link";
import type { Ctx } from "@/types";
import { href, t } from "@/lib/i18n";
import { breadcrumbs } from "@/content/registry";

export function Breadcrumbs({ slug, ctx, dark = false }: { slug: string; ctx: Ctx; dark?: boolean }) {
  const crumbs = breadcrumbs(slug);
  const L = ctx.locale;
  return (
    <nav aria-label="Breadcrumb" className={`text-xs ${dark ? "text-ivory/70" : "text-graphite/70"}`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li><Link href={href(L, "")} className="hover:underline">{t(L, "common.home")}</Link></li>
        {crumbs.map((c, i) => (
          <li key={c.slug} className="flex items-center gap-2">
            <span aria-hidden className="rtl:rotate-180">›</span>
            {i === crumbs.length - 1 ? <span aria-current="page" className="font-semibold">{c.title[L]}</span> : <Link href={href(L, c.slug)} className="hover:underline">{c.title[L]}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
