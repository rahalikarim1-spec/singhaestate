import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { isLocale, mkCtx } from "@/lib/i18n";
import { Home } from "@/components/sections/Home";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const bi = (await cookies()).get("sg_bi")?.value === "1";
  return <main id="main"><Home ctx={mkCtx(locale, bi)} /></main>;
}
