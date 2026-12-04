import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, mkCtx } from "@/lib/i18n";
import { getPage } from "@/content/registry";
import { InvestorLanding } from "@/components/sections/InvestorLanding";
import { PageView } from "@/components/sections/PageView";

type P = { params: Promise<{ locale: string; slug?: string[] }>; searchParams?: Promise<{ view?: string }> };
const full = (s?: string[]) => ["investor-experience", ...(s ?? [])].join("/");

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getPage(full(slug));
  return p && isLocale(locale) ? { title: p.title[locale], description: p.summary[locale] } : {};
}

export default async function Page({ params, searchParams }: P) {
  const { locale, slug } = await params;
  const s = full(slug);
  if (!isLocale(locale) || !getPage(s)) notFound();
  const bi = (await cookies()).get("sg_bi")?.value === "1";
  if (!slug?.length) {
    const view = (await searchParams)?.view === "management" ? "management" : "investor";
    return <main id="main"><InvestorLanding view={view} /></main>;
  }
  return <main id="main"><PageView slug={s} ctx={mkCtx(locale, bi)} variant="investor" /></main>;
}
