import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, authConfigured, clearFailures, createSession, passwordMatches, rateLimited, recordFailure, safeNext } from "@/lib/auth/session";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const locale = form.get("locale") === "ar" ? "ar" : "en";
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const back = (error: string) => {
    const u = new URL(`/${locale}/login`, req.url);
    u.searchParams.set("error", error);
    return NextResponse.redirect(u, 303);
  };
  if (!authConfigured()) return back("config");
  if (rateLimited(ip)) return back("rate");
  const pw = String(form.get("password") ?? "");
  if (!passwordMatches(pw)) {
    recordFailure(ip);
    return back("invalid");
  }
  clearFailures(ip);
  const dest = safeNext(String(form.get("next") ?? ""), `/${locale}`);
  const res = NextResponse.redirect(new URL(dest, req.url), 303);
  const { value, maxAge } = createSession();
  res.cookies.set(COOKIE_NAME, value, { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge });
  return res;
}
