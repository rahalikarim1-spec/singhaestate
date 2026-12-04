import { cookies } from "next/headers";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isLocale, mkCtx } from "@/lib/i18n";
import { slides } from "@/content/slides";
import { PresentationMode } from "@/components/interactive/PresentationMode";

export default async function Present({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const bi = (await cookies()).get("sg_bi")?.value === "1";
  return <main id="main"><Suspense fallback={null}><PresentationMode slides={slides} ctx={mkCtx(locale, bi)} /></Suspense></main>;
}
