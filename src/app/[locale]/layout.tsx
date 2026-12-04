import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { dirOf, isLocale, t } from "@/lib/i18n";
import { LOCALES } from "@/types";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#14231F", viewportFit: "cover" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "en";
  return {
    title: { default: t(l, "brand.title"), template: `%s · ${t(l, "brand.short")}` },
    description: t(l, "common.notOfficial"),
    robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noarchive: true, nosnippet: true, noimageindex: true } },
    referrer: "no-referrer",
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} dir={dirOf(locale)}>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
