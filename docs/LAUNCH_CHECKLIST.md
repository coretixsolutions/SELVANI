# SÉLVANI — Launch Checklist (Phase 06)

**Date:** 2026-12-03  
**Phase:** 06 (preparation only — no launch performed)  
**Status:** Prepared; items marked PASS / PENDING.  
**Companion:** `docs/DEPLOYMENT_PLAN.md`, `docs/PRODUCTION_CONFIGURATION.md`

Legend: **[PASS]** verified complete · **[PENDING]** not yet done · **[N/A]** not applicable to this static site.

---

## A. Domain & DNS (client/business)

- [PENDING] Purchase/register production domain (client decision; no fabrication).
- [PENDING] Decide canonical host (`www` vs apex) and redirect the other to it.
- [PENDING] Configure DNS records at registrar/Cloudflare per host instructions.
- [PENDING] Verify domain ownership in hosting dashboard.

## B. Hosting configuration (client/technical)

- [PENDING] Select hosting provider (recommendation: Cloudflare Pages — see `DEPLOYMENT_PLAN.md` §4).
- [PENDING] Create hosting account (client; not performed).
- [PENDING] Connect Git repository to host (requires initial commit + push — see §J).
- [PENDING] Set production branch (e.g. `master` or `main`).
- [PENDING] Configure build command `npm run build` and publish directory `dist`.
- [PENDING] Set Node version to `>=22.23.4` in host build settings.
- [PASS] Build succeeds locally (`npm run build`, exit 0, 14 pages + sitemap + robots).

## C. HTTPS

- [PENDING] Confirm automatic TLS certificate provisioned by host.
- [PENDING] Verify `http://` → `https://` redirect.
- [PENDING] Verify HSTS header present with appropriate max-age (see `PRODUCTION_CONFIGURATION.md`).

## D. Environment variables

- [PENDING] Set `PUBLIC_SITE_URL` to production origin in host env.
- [PENDING] Set `PUBLIC_WHATSAPP_NUMBER` when client provides number (digits only).
- [PASS] `.env` gitignored; `.env.example` template present with empty values.
- [PASS] No secrets hardcoded in source.

## E. Production build

- [PASS] `npm run build` PASS (exit 0).
- [PASS] `npx tsc --noEmit` PASS (exit 0).
- [PASS] `npm run format:check` PASS (all matched files).
- [PASS] Playwright E2E PASS (45 passed, 1 skipped — see §K).
- [PASS] Axe-core PASS (0 serious/critical on 4 routes × 2 viewports).
- [PASS] `npm audit` PASS (0 vulnerabilities).
- [PENDING] `astro check` unavailable (TS 7 vs Astro TS 6) — documented, not fixed.
- [PENDING] Lighthouse/Core Web Vitals not measured (tool not installed).

## F. Redirects & canonical URLs

- [PENDING] Set `PUBLIC_SITE_URL` and rebuild; verify all canonical/OG/JSON-LD/sitemap/robots URLs use production origin.
- [PENDING] Configure www ↔ apex redirect at host/DNS.
- [PASS] Canonical tags render on all pages (fallback origin).
- [PASS] JSON-LD URLs now derive from `Astro.site` (Phase 06 update).
- [PASS] Sitemap/robots now derive origin from `Astro.site` (Phase 06 update).

## G. Sitemap submission

- [PENDING] Verify `https://<domain>/sitemap.xml` returns valid XML with production URLs.
- [PENDING] Submit sitemap in Google Search Console.
- [PENDING] Submit sitemap in Bing Webmaster Tools (optional).

## H. Search Console setup

- [PENDING] Verify domain/URL-prefix property in Google Search Console.
- [PENDING] Verify domain/URL-prefix property in Bing Webmaster Tools (optional).
- [PENDING] Request indexing of homepage (optional).

## I. Analytics & privacy (client/business decision)

- [PENDING] Decide whether to add analytics (currently none).
- [PENDING] If analytics added: select privacy-friendly provider; document data collection in privacy policy; assess cookie consent (GDPR/CCPA).
- [N/A] No cookies set by current site (no auth/session).

## J. Git readiness

- [PASS] State recorded: repo initialized on `master`, no commits, all files untracked.
- [PENDING] Obtain approval to commit.
- [PENDING] Review `git status`; ensure `.env` not staged.
- [PENDING] Create initial commit.
- [PENDING] Push to Git provider (GitHub/GitLab/Bitbucket).
- [PENDING] Connect host to repository.

## K. Playwright result notation clarification

Phase 05 reported "45 passed, 1 skipped" (written as `45/1` in some notes).  
- `45` = tests **passed**.  
- `1` = tests **skipped** (not failed).  
- The single skip is in `tests/e2e/home.spec.ts`: `test.skip(!!viewport && viewport.width < 768, 'Desktop-only navigation')` — a desktop-only navigation assertion intentionally skipped on the mobile (Pixel 5) project.  
- **No test failures** were recorded. Total tests run: 46 (45 passed + 1 skipped).

## L. Contact configuration

- [PENDING] Client provides WhatsApp business number.
- [PENDING] Set `PUBLIC_WHATSAPP_NUMBER` and rebuild; verify enquiry button becomes active.
- [PENDING] Client provides real social URLs (Instagram/Pinterest/Journal) to replace footer placeholders.
- [PENDING] Verify WhatsApp pre-filled message format (product/collection/size/colour).

## M. Final accessibility checks

- [PASS] Axe-core: 0 serious/critical on 4 routes × 2 viewports.
- [PASS] Keyboard navigation + focus trap (mobile menu) tested via Playwright.
- [PASS] Reduced-motion behavior verified.
- [PASS] Contrast fixes applied (champagne accent darkened to `#7a6233`).
- [PENDING] Full WCAG 2.2 AA manual screen-reader (AT) pass not performed — not claimed.
- [PENDING] Re-run axe-core on production URL after deploy (post-launch).

## N. Browser & mobile verification

- [PASS] Desktop Chrome (Playwright project) — 45 passed.
- [PASS] Mobile Chrome / Pixel 5 (Playwright project) — included.
- [PENDING] Safari, Firefox, Edge manual verification (not run).
- [PENDING] Real-device mobile verification (not run).
- [PENDING] Lighthouse on real device/network (not run).

## O. Security & production headers

- [PASS] `npm audit`: 0 vulnerabilities.
- [PASS] No hardcoded secrets; `.env` gitignored.
- [PASS] External links use `rel="noopener noreferrer"`.
- [PASS] Static output only; no endpoints/auth/DB.
- [PENDING] Configure security headers at host/CDN (CSP, HSTS, X-Frame-Options, etc.) — see `PRODUCTION_CONFIGURATION.md`.
- [PENDING] Deny access to `/.git`, lockfiles, source maps in production.
- [PENDING] Post-launch perimeter audit (OWASP surface) on live URL.

## P. Backup & rollback

- [PENDING] Document last successful deployment ID/commit in host dashboard.
- [PENDING] Keep last good `dist/` artifact (local or CI).
- [PENDING] Verify rollback procedure (redeploy previous build) — target < 5 minutes.
- [N/A] No database migrations to roll back.

## Q. Post-launch verification (first hour)

- [PENDING] Health check: homepage returns 200.
- [PENDING] Error rate normal (no 5xx).
- [PENDING] Latency normal (no regression).
- [PENDING] Critical flows work (home, collections, product, enquiry).
- [PENDING] Logs flowing and readable.
- [PENDING] Rollback verified ready.

---

## PASS / FAIL / PENDING summary

**PASS:** Build, typecheck, format, E2E (45 passed / 1 skipped), axe-core (0 serious/critical), npm audit, SEO output, internal links, responsive layouts, reduced motion, mobile menu, missing-route handling, git state recorded, production config docs prepared.

**FAIL:** None.

**PENDING:** Real domain, WhatsApp number, hosting account, git commit/push, production headers, Lighthouse measurement, full AT pass, broader browser/device verification, analytics/privacy decision, optional custom 404 page.
EOF
## Phase 07: Final Launch Gate

| Item | Result |
|---|---|
| `npm run build` | PASS — 15 pages + sitemap + robots, exit 0 |
| `npx tsc --noEmit` | PASS — exit 0 |
| `npm run format:check` | PASS — all matched files |
| Playwright E2E | PASS — 45 passed, 1 skipped |
| Axe-core (automated) | PASS — 0 serious/critical on 4 routes × 2 viewports |
| Cross-browser smoke test | PASS — 4 engines × 3 viewports × 5 routes; 0 failures |
| Lighthouse (6 routes) | PASS — Perf 98-100, Accessibility 100, BP 100, SEO 100 |
| Custom 404 page | Added — `src/pages/404.astro` emitted; improves UX |
| Git commit/push | PENDING — approval required; no commits per boundary |
| Real domain / `PUBLIC_SITE_URL` | PENDING — client to configure; fallback to `selvani.example` |
| WhatsApp number / `PUBLIC_WHATSAPP_NUMBER` | PENDING — client to provide digits only |
| Production headers (CSP, HSTS, etc.) | PENDING — host/CDN responsibility after deploy |
| Full AT/screen-reader pass | PENDING — not claimed without evidence |
| Real social URLs | PENDING — client to provide; replace placeholders |

**Phase 07 overall: VERIFICATION COMPLETE (handoff only. No deployment performed.)**

---

**PASS / FAIL / PENDING summary** (updated)

**PASS:** Build, typecheck, format, E2E (45 passed / 1 skipped), axe-core (0 serious/critical), npm audit, SEO output, internal links, responsive layouts, reduced motion, mobile menu, missing-route handling, git state recorded, production config docs prepared, custom 404 page added, cross-browser verification across 4 engines.

**FAIL:** None.

**PENDING:** Real domain, WhatsApp number, hosting account, git commit/push (approval required), production headers, Lighthouse field measurement, full AT pass, broader browser/device verification, analytics/privacy decision, real social URLs replacing placeholders.
