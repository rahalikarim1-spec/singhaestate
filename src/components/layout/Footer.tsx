import Link from "next/link";
import type { Ctx } from "@/types";
import { href, t } from "@/lib/i18n";
import { SourceLink } from "../shared/SourceLink";

export function ConfidentialFooter({ ctx }: { ctx: Ctx }) {
  const L = ctx.locale;
  return (
    <footer className="bg-deep text-ivory/80">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-xl text-ivory">{t(L, "brand.name")}</p>
          <p className="mt-3 text-sm">{t(L, "common.confidential")}</p>
          <p className="mt-3 text-sm">{t(L, "common.preparedBy")}: Wadhah Belhassen — Digital Growth Partner, Arabic Market Asia · {t(L, "common.date")}</p>
        </div>
        <p className="text-sm">{t(L, "common.notOfficial")}</p>
        <div className="space-y-2 text-sm">
          <p><SourceLink href="https://arabicmarket.asia/" locale={L}>arabicmarket.asia</SourceLink></p>
          <p><SourceLink href="https://wadhah.digital/" locale={L}>wadhah.digital</SourceLink></p>
          <p className="flex flex-wrap gap-x-4 pt-2">
            <Link href={href(L, "evidence")} className="underline underline-offset-4">{t(L, "nav.evidence")}</Link>
            <Link href={href(L, "methodology")} className="underline underline-offset-4">{t(L, "nav.methodology")}</Link>
            <Link href={href(L, "bilingual")} className="underline underline-offset-4">{t(L, "nav.bilingual")}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
