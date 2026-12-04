# QA Report

Executed in the build sandbox (Linux, Node 22, Chromium via Playwright). Only checks marked PASS were actually run.

| Check | Result |
|---|---|
| `npm run typecheck` (tsc --noEmit) | PASS, 0 errors |
| `npm run lint` | PASS, 0 errors (2 warnings: anonymous default export in config files) |
| `npm run validate:data` | PASS — 25 evidence, 14 findings, 56 pages, 134 keywords, 302 i18n keys in EN/AR parity; WARN: keyword export partial |
| `npm run validate:links` (internal) | PASS — 56 pages; 23 external URLs collected |
| External link check | NOT VERIFIED — all 23 unreachable from sandbox (see `link-verification-register.md`) |
| `npm run test:unit` | PASS — 4/4 forecast tests |
| `npm run build` (Next 16.5 / Turbopack) | PASS |
| Route crawl (authenticated) | PASS — 112/112 (56 pages × EN/AR) return 200, no unresolved component |
| `npm run test:e2e` | PASS — 50/50 on 3 consecutive runs: auth redirect, robots, noindex headers, protected-asset 401/404/traversal, EN LTR / AR RTL, language switch preserving route+query, bilingual toggle, navigator open/Escape, keyword search, simulator, consultation form labelled demo, presentation mode, investor back-button, no horizontal overflow at 360/390/768/1024/1440/1920 |

Defect found and fixed during QA: header dropdowns overflowed the viewport at 1024px (horizontal scroll); last three menus now align to the end edge.

## Not tested
- Real device/browser matrix beyond Chromium; screen-reader walkthrough; automated axe audit; print output of the presentation; Lighthouse performance.
- Rate limiting under multiple instances.
- Content accuracy against live official sources (see outstanding checklist).
