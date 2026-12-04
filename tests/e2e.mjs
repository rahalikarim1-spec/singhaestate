// End-to-end checks. Requires a running server (npm start) and ACCESS_PASSWORD in env (E2E_PASSWORD).
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const BASE = process.env.E2E_BASE ?? "http://localhost:3100";
const PASS = process.env.E2E_PASSWORD ?? "test-pass-123";
let pass = 0, fail = 0;
const ok = (c, name, extra = "") => { if (c) { pass++; console.log("  ✓", name); } else { fail++; console.log("  ✗", name, extra); } };

const browser = await chromium.launch();
const anon = await browser.newContext();
let r = await anon.request.get(BASE + "/en", { maxRedirects: 0 });
ok(r.status() === 307 && r.headers().location.includes("/en/login"), "unauthenticated → login redirect", r.status());
r = await anon.request.get(BASE + "/robots.txt");
ok((await r.text()).includes("Disallow: /"), "robots.txt disallows all");
r = await anon.request.get(BASE + "/en/login");
ok(/noindex/.test(r.headers()["x-robots-tag"] ?? ""), "login has X-Robots-Tag noindex");
ok(/noindex/.test(await r.text()), "login has meta robots noindex");
r = await anon.request.get(BASE + "/api/protected-assets/anything.png");
ok(r.status() === 401, "protected asset requires session", r.status());
r = await anon.request.post(BASE + "/api/auth/login", { form: { password: "wrong", locale: "en", next: "" }, maxRedirects: 0 });
ok(r.status() === 303 && r.headers().location.includes("error=invalid"), "wrong passcode rejected");

const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errs = [];
page.on("pageerror", (e) => errs.push(e.message));
await page.goto(BASE + "/en/login");
await page.fill('input[name="password"]', PASS);
await Promise.all([page.waitForURL(/\/en\/?$/), page.click('button[type="submit"]')]);
ok(true, "login succeeds and lands on /en");
ok(/Unlocking the GCC luxury/.test(await page.textContent("h1")), "EN home hero");
ok((await page.getAttribute("html", "dir")) === "ltr", "EN is LTR");
ok(/noindex/.test(await page.getAttribute('meta[name="robots"]', "content")), "authenticated page noindex meta");
r = await ctx.request.get(BASE + "/api/protected-assets/nope.png");
ok(r.status() === 404, "protected asset 404 for missing file", r.status());
r = await ctx.request.get(BASE + "/api/protected-assets/..%2F..%2Fpackage.json");
ok([400, 403, 404].includes(r.status()), "path traversal blocked", r.status());
r = await ctx.request.get(BASE + "/en/does-not-exist");
ok(r.status() === 404, "404 on unknown route");

// Arabic + RTL
await page.goto(BASE + "/ar");
ok((await page.getAttribute("html", "dir")) === "rtl" && (await page.getAttribute("html", "lang")) === "ar", "AR page is RTL with lang=ar");

// Investor demo: Arabic RTL, view toggle keeps page, management notes appear only in management view
await page.goto(BASE + "/en/investor-experience", { waitUntil: "networkidle" });
ok(/\/ar\/investor-experience/.test(page.url()), "investor demo opens in Arabic route");
ok((await page.getAttribute("html", "dir")) === "rtl", "investor demo is RTL");
ok(/امتلك عنوانك في قلب بانكوك/.test(await page.textContent("h1")), "investor hero headline");
ok((await page.locator("text=Management note").count()) === 0, "investor view hides management notes");
await page.click('button:has-text("Management View")');
await page.waitForURL(/view=management/);
ok((await page.locator("summary:has-text('Management note')").count()) >= 9, "management view shows annotations");
ok((await page.locator("text=Strategic Navigator").count()) === 0, "no strategic navigator in investor demo");
await page.click('button:has-text("Investor View")');
await page.waitForFunction(() => !location.search.includes("view=management"));
ok(true, "toggle back to investor view");

// Navigator
await page.goto(BASE + "/en/opportunity/ownership");
await page.click('button:has-text("Strategic Navigator")');
ok(await page.locator("#strategic-navigator-panel").isVisible(), "navigator opens");
await page.keyboard.press("Escape");
ok(!(await page.locator("#strategic-navigator-panel").isVisible()), "navigator closes on Escape");

// Keyword explorer filter
await page.goto(BASE + "/en/intelligence/search-demand");
const before = await page.locator("table tbody tr").count();
const search = page.locator('input[type="search"], input[placeholder*="earch"]').first();
if (await search.count()) { await search.fill("zzzzqq-no-match"); await page.waitForTimeout(300); ok((await page.locator("table tbody tr").count()) < before, "keyword search filters rows"); }
else ok(false, "keyword search input present");

// Simulator
await page.goto(BASE + "/en/strategy/forecast");
ok((await page.locator("input[type=number], input[type=range]").count()) > 2, "simulator inputs present");
ok(/not a (forecast|guarantee)|illustrative|scenario/i.test(await page.textContent("main")), "simulator carries scenario disclaimer");

// Demo form (local only)
await page.goto(BASE + "/en/investor-experience/consultation");
const posts = [];
page.on("request", (q) => { if (q.method() === "POST" && !q.url().includes("_next")) posts.push(q.url()); });
ok((await page.locator("form").count()) > 0, "consultation form present");
ok(/demo|not sent|concept/i.test(await page.textContent("main")), "form labelled as demonstration");

// Presentation mode
await page.goto(BASE + "/en/present", { waitUntil: "networkidle" });
const t1 = await page.textContent("main");
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(400);
ok((await page.textContent("main")) !== t1 || /slide=2/.test(page.url()), "presentation advances with ArrowRight");

// Investor chrome
await page.goto(BASE + "/en/investor-experience");
ok((await page.locator('a:has-text("Back to Strategic Presentation")').count()) > 0, "investor area has back-to-strategic button");

// Responsive: no horizontal overflow
for (const w of [360, 390, 768, 1024, 1440, 1920]) {
  await page.setViewportSize({ width: w, height: 900 });
  for (const p of ["/en", "/ar/opportunity/ownership", "/en/intelligence/search-demand", "/en/strategy/forecast"]) {
    await page.goto(BASE + p, { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok(o <= 1, `no horizontal overflow ${w}px ${p}`, `(+${o})`);
  }
}
ok(errs.length === 0, "no uncaught page errors", errs.join(" | "));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
