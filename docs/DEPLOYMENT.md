# Deployment (Node.js hosting, e.g. Hostinger)

This site needs a **Node.js runtime** (server-side auth, API routes, `proxy.ts`). Static-only hosting will not work. Nothing here is deployed automatically.

1. Requirements: Node.js ≥ 20.9 (tested on 22), npm.
2. Upload the repository (or CI artifact). Do **not** upload `.env.local`.
3. Set environment variables in the host panel:
   - `ACCESS_PASSWORD` — the shared passcode (long, random).
   - `SESSION_SECRET` — ≥ 32 random characters (e.g. `openssl rand -base64 48`).
   - `SESSION_TTL_HOURS` — optional, default 8.
4. `npm ci && npm run build`, then start with `npm start` (set `PORT` as the host requires).
5. Serve over **HTTPS only** (session cookie is `Secure` in production; HSTS is sent).
6. Copy evidence files to `research/evidence/` on the server (they are git-ignored and never in `public/`).
7. Verify after deploy: `/` redirects to `/en/login`; `/robots.txt` = `Disallow: /`; responses carry `X-Robots-Tag: noindex…`; `/api/protected-assets/x` without a session returns 401.
8. Rotate `ACCESS_PASSWORD` / `SESSION_SECRET` to revoke all sessions. Run a single instance (rate-limit state is in-memory).
