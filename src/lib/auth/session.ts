import { createHmac, timingSafeEqual, createHash } from "node:crypto";

export const COOKIE_NAME = "sg_session";

export function authConfigured(): boolean {
  return Boolean(process.env.ACCESS_PASSWORD && (process.env.SESSION_SECRET ?? "").length >= 32);
}
const ttlSeconds = () => Math.max(1, Number(process.env.SESSION_TTL_HOURS ?? 12)) * 3600;
const b64u = (b: Buffer) => b.toString("base64url");
const sign = (payload: string) => b64u(createHmac("sha256", process.env.SESSION_SECRET as string).update(payload).digest());

export function createSession(): { value: string; maxAge: number } {
  const maxAge = ttlSeconds();
  const payload = b64u(Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + maxAge, v: 1 })));
  return { value: `${payload}.${sign(payload)}`, maxAge };
}

export function verifySession(token: string | undefined): boolean {
  if (!token || !authConfigured()) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return false;
  try {
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { exp: number };
    return typeof exp === "number" && exp > Date.now() / 1000;
  } catch {
    return false;
  }
}

export function passwordMatches(input: string): boolean {
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(process.env.ACCESS_PASSWORD ?? "").digest();
  return timingSafeEqual(a, b);
}

// --- Minimal in-memory rate limiter (per process). Use a shared store if scaling horizontally. ---
const attempts = new Map<string, { n: number; reset: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 6;
export function rateLimited(key: string): boolean {
  const now = Date.now();
  const rec = attempts.get(key);
  if (!rec || rec.reset < now) return false;
  return rec.n >= MAX_ATTEMPTS;
}
export function recordFailure(key: string) {
  const now = Date.now();
  const rec = attempts.get(key);
  if (!rec || rec.reset < now) attempts.set(key, { n: 1, reset: now + WINDOW_MS });
  else rec.n += 1;
}
export function clearFailures(key: string) {
  attempts.delete(key);
}

/** Only allow same-site relative redirects. */
export function safeNext(next: string | null | undefined, fallback: string): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\") || next.startsWith("/api/")) return fallback;
  return next;
}
