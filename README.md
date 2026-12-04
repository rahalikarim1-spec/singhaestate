# Singha Estate × Arabic Market Asia — GCC Market Intelligence & International Growth Strategy

Private, bilingual (EN `/en`, AR RTL `/ar`) strategic presentation site. Prepared by Wadhah Belhassen (Arabic Market Asia), December 2026.
**Confidential — Independent Preliminary Strategic Assessment.** Not an official Singha Estate site; implies no contract, appointment or endorsement.

## Stack
Next.js 16 (App Router, Turbopack, `proxy.ts`), React 19, Tailwind v4, Recharts (lazy), zod, Playwright (tests). Static JSON data in `data/`, UI strings in `messages/`, page content in `src/content/`.

## Quick start
```bash
cp .env.example .env.local   # set ACCESS_PASSWORD and SESSION_SECRET (>= 32 chars)
npm install
npm run dev                  # http://localhost:3000  → redirects to /en/login
```
Without `ACCESS_PASSWORD` + `SESSION_SECRET` the server **fails closed** (HTTP 503).

## Scripts
| Command | Purpose |
|---|---|
| `npm run typecheck` / `npm run lint` | TypeScript / ESLint |
| `npm run validate:data` | zod schemas, evidence/finding/page cross-references, EN/AR key parity, `t()` key usage, forbidden-claim guard |
| `npm run validate:links` | internal link validation; `-- --external` writes `docs/link-verification-register.md` |
| `npm run import:keywords` | rebuild `data/keywords.json` from `data/seed/keywords.seed.txt` or raw exports in `research/raw/keyword-planner/` |
| `npm run import:semrush` | reports SEMrush files found in `research/raw/semrush/` (none supplied yet) |
| `npm run reconcile` | writes `docs/data-reconciliation-report.md` |
| `npm run test:unit` | forecast formula unit tests |
| `npm run test:e2e` | Playwright against a running server (`E2E_BASE`, `E2E_PASSWORD`) |
| `npm run build` / `npm start` | production build / server |

## Security model
- Server-side gate in `src/proxy.ts`: only `/{locale}/login`, `/api/auth/login` and `/robots.txt` are public. Everything else needs an HMAC-signed, expiring `sg_session` cookie (HttpOnly, SameSite=Lax, Secure in production).
- Login: shared passcode, constant-time compare, in-memory rate limit (6 / 15 min per client). Redirect targets sanitised.
- Evidence files live in `research/evidence/` (outside `public/`, git-ignored) and are served only by `/api/protected-assets/*` after re-verifying the session; traversal blocked, extension whitelist, `no-store`.
- Headers: `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet, noimageindex`, CSP, HSTS, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`. `robots.txt` = `Disallow: /`.
- No secrets in client bundles; no external analytics, fonts or trackers. The consultation form is a local demonstration and transmits nothing.
- Limitation: the rate limiter is per-process memory (resets on restart; not shared across instances).

## Where to put research files
Place originals in `research/evidence/` (screenshots, for the Evidence Library) and `research/raw/<source>/` (exports). Expected files and their status: see `docs/data-reconciliation-report.md`. Run `npm run reconcile` after adding files.

## Documents
`docs/DEPLOYMENT.md`, `docs/QA-REPORT.md`, `docs/OUTSTANDING-INFORMATION.md`, `docs/data-reconciliation-report.md`, `docs/link-verification-register.md`.
