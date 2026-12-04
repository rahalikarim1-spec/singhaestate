import { notFound } from "next/navigation";
import { isLocale, other, t } from "@/lib/i18n";
import { ConceptArt } from "@/components/shared/ConceptArt";

export default async function Login({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ error?: string; next?: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const sp = await searchParams;
  const err = sp.error === "invalid" ? t(locale, "login.invalid") : sp.error === "rate" ? t(locale, "login.rate") : sp.error === "config" ? t(locale, "login.config") : "";
  return (
    <main id="main" className="relative isolate grid min-h-dvh place-items-center overflow-hidden bg-deep px-4 text-ivory">
      <ConceptArt variant={1} locale={locale} className="absolute inset-0 -z-10 opacity-40" label={false} />
      <div className="w-full max-w-md border border-gold/40 bg-forest/90 p-8">
        <p className="tracking-eyebrow text-xs uppercase text-gold">{t(locale, "common.confidential")}</p>
        <h1 className="font-display mt-4 text-3xl">{t(locale, "login.title")}</h1>
        <p className="mt-3 text-sm text-ivory/80">{t(locale, "login.lead")}</p>
        <form method="post" action="/api/auth/login" className="mt-6 grid gap-4">
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="next" value={sp.next ?? ""} />
          <label className="grid gap-1 text-sm">{t(locale, "login.password")}
            <input name="password" type="password" required autoComplete="current-password" autoFocus className="border border-white/30 bg-deep px-3 py-3 text-ivory" aria-invalid={Boolean(err)} aria-describedby={err ? "login-err" : undefined} />
          </label>
          {err && <p id="login-err" role="alert" className="text-sm text-red-300">{err}</p>}
          <button type="submit" className="bg-gold px-6 py-3 font-medium text-forest hover:bg-soft-gold">{t(locale, "login.submit")}</button>
        </form>
        <p className="mt-6 text-xs text-ivory/60">{t(locale, "login.notice")}</p>
        <a href={`/${other(locale)}/login`} className="mt-4 inline-block text-sm text-gold underline underline-offset-4">{t(other(locale), "nav.language")}</a>
        <p className="mt-4 text-[11px] text-ivory/50">{t(locale, "common.notOfficial")}</p>
      </div>
    </main>
  );
}
