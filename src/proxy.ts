import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, authConfigured, verifySession } from "@/lib/auth/session";

/** Review phase: auth gate is OFF unless AUTH_ENABLED=true. All auth code below is preserved for reactivation. */
const AUTH_ENABLED = process.env.AUTH_ENABLED === "true";
const PUBLIC_PATHS = ["/api/auth/login", "/robots.txt"];

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const robots = { "X-Robots-Tag": "noindex, nofollow, noarchive" };

  if (pathname === "/robots.txt") {
    return new NextResponse("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain", ...robots } });
  }
  if (!AUTH_ENABLED) {
    const seg = pathname.split("/")[1];
    if (pathname === "/") return NextResponse.redirect(new URL("/en", req.url));
    if (pathname === "/en/investor-experience") return NextResponse.redirect(new URL(`/ar/investor-experience${search}`, req.url));
    if (pathname === "/en/login" || pathname === "/ar/login") return NextResponse.redirect(new URL(`/${seg}`, req.url));
    if (!pathname.startsWith("/api/") && seg !== "en" && seg !== "ar") return NextResponse.redirect(new URL(`/en${pathname}${search}`, req.url));
    return NextResponse.next(); // protected-assets route still verifies its own session
  }
  if (!authConfigured()) {
    return new NextResponse("Service not configured: set ACCESS_PASSWORD and SESSION_SECRET (>=32 chars).", { status: 503, headers: robots });
  }
  if (PUBLIC_PATHS.includes(pathname)) return NextResponse.next();

  const authed = verifySession(req.cookies.get(COOKIE_NAME)?.value);
  const first = pathname.split("/")[1];
  const locale = first === "ar" ? "ar" : "en";

  // Login page is the only public page.
  if (pathname === `/${locale}/login`) {
    if (authed) return NextResponse.redirect(new URL(`/${locale}`, req.url));
    return NextResponse.next();
  }
  if (!authed) {
    if (pathname.startsWith("/api/")) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: robots });
    const url = new URL(`/${locale}/login`, req.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }
  // Authenticated: root -> default locale
  if (pathname === "/") return NextResponse.redirect(new URL("/en", req.url));
  if (pathname === "/en/investor-experience") return NextResponse.redirect(new URL(`/ar/investor-experience${search}`, req.url));
  if (!pathname.startsWith("/api/") && first !== "en" && first !== "ar") return NextResponse.redirect(new URL(`/en${pathname}${search}`, req.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
