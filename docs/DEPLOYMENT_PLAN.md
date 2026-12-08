# SÉLVANI — Deployment Plan (Phase 06)

**Date:** 2026-12-03  
**Phase:** 06 (preparation only — no deployment performed)  
**Status:** PASS (plan prepared; deployment requires separate explicit authorization)  
**Project root:** `D:\Coretix Projects\SELVANI`

---

## 1. Deployment boundary

This document is a **plan and configuration guide only**. No account was created, no domain was purchased, no service was activated, and no file was deployed. Actual deployment requires explicit, separate authorization and completion of all items in `docs/LAUNCH_CHECKLIST.md`.

## 2. Project deployment profile

- **Site type:** Static only (`output: 'static'` in `astro.config.mjs`). No SSR, no adapter, no backend, no database, no auth.
- **Build command:** `npm run build` (runs `astro build`).
- **Output directory:** `dist/`.
- **Node requirement:** Node `>=22.23.4` (verified: v24.19.0). npm `>=9.6.5` (verified: 11.17.0).
- **Page count:** 14 HTML pages + `sitemap.xml` + `robots.txt` (verified build).
- **Assets:** Astro-optimized WebP images with responsive `srcset`/`sizes`; Google Fonts via `display=swap` + preconnect.
- **Runtime JS:** Minimal — GSAP scoped to homepage; one React island (`ProductEnquiry`) hydrated with `client:visible`.

## 3. Hosting evaluation

| Criterion | Cloudflare Pages | Vercel | Netlify |
|---|---|---|---|
| Astro static support | Yes — zero config (build `astro build`, publish `dist`) | Yes — zero config | Yes — zero config |
| Static asset delivery | Global CDN; static asset requests free/unlimited; storage free | Global edge; 100 GB/mo on Hobby | CDN; credit-based (20 credits/GB bandwidth on current plans) |
| Custom domain | Yes; supports zones hosted elsewhere (Pages advantage) | Yes; automatic TLS | Yes; automatic TLS |
| HTTPS | Automatic TLS | Automatic TLS | Automatic TLS |
| `_headers` / `_redirects` | Supported (`_headers`/`_redirects` in `public/`) | `_headers` ignored; use `vercel.json`/middleware | Supported |
| Commercial-use on free tier | No stated non-commercial restriction | Hobby restricted to non-commercial personal use | Credit-based; commercial use allowed but credits consumed |
| Build settings | `npm run build` / `dist` | `npm run build` / `dist` | `npm run build` / `dist` |
| Preview deploys | Yes (branch previews) | Yes (PR previews) | Yes (deploy previews) |
| 404 handling | Custom `404.html` served when present | Automatic | Automatic |
| Notes | Cloudflare now recommends Workers for new projects; Pages remains supported and is simpler for static sites with external DNS | Strong DX/preview UX; paid plan needed for business/commercial use | Forms available if ever needed; credit exhaustion pauses projects |

Sources: Astro deploy docs (deploy/astro on Vercel/Netlify/Cloudflare); Cloudflare Workers static-assets + Pages docs; Vercel Astro + fair-use guidelines; Netlify Astro docs; verified 2026-12-03.

## 4. Recommended hosting provider

**Recommendation: Cloudflare Pages** (with Cloudflare Workers static assets as the forward path if DNS moves to Cloudflare).

Rationale:
1. **Astro compatibility:** static output deploys with zero configuration; no adapter required.
2. **Static asset delivery:** global CDN with free, unlimited static asset requests and no storage charge — ideal for a media-led fashion site.
3. **Custom domain + HTTPS:** automatic provisioning; Pages supports custom domains on zones hosted at other DNS providers, which keeps client DNS flexibility.
4. **Deployment simplicity:** Git-connected builds, preview deployments, and a clear build/output contract (`npm run build` → `dist`).
5. **Cost:** generous free tier with no commercial-use restriction, unlike Vercel Hobby; no credit exhaustion risk, unlike Netlify.
6. **Headers/redirects:** `_headers` and `_redirects` files are honored, which lets us ship the required security headers (CSP, HSTS, etc.) and canonical/www redirects without host-specific config.
7. **Future maintainability:** if the site later needs on-demand rendering, the path is the `@astrojs/cloudflare` adapter on Workers; Pages remains supported for static projects.

**Alternatives documented for client decision:**
- **Vercel (Pro)** — excellent preview DX and automatic 404; required for commercial use; ignores `_headers` (must configure via `vercel.json` or middleware).
- **Netlify (Pro)** — automatic 404, forms support; credit-based billing with exhaustion risk; good `_headers` support.

## 5. Production build configuration

- `astro.config.mjs`: `output: 'static'`, `site` from `PUBLIC_SITE_URL` (fallback `undefined`); dev port 4321.
- **Before production build:** set `PUBLIC_SITE_URL` to the final origin (e.g. `https://www.example.com`) so `Astro.site` resolves and canonical/OG/sitemap/robots/JSON-LD URLs are correct.
- No adapter is required for static output; do not add one unless SSR is introduced later.
- Build verification: `npm run build` must exit 0 and emit 14 pages + `sitemap.xml` + `robots.txt`.

## 6. Environment variables

| Variable | Purpose | Source | Status |
|---|---|---|---|
| `PUBLIC_SITE_URL` | Canonical/OG/sitemap/robots/JSON-LD origin | `.env` / host env | Pending real domain |
| `PUBLIC_WHATSAPP_NUMBER` | WhatsApp enquiry number (digits only) | `.env` / host env | Pending client |

- Set both in the hosting provider's environment (build-time and runtime are the same for static builds; Astro inlines `PUBLIC_*` at build time).
- Never commit real values; `.env` is gitignored; `.env.example` is the template.
- `.env.example` must remain a template with empty values.

## 7. Canonical URLs, sitemap, robots

- `BaseLayout.astro` uses `Astro.site ?? new URL('https://selvani.example')` for canonical/OG URLs.
- `sitemap.xml.ts` and `robots.txt.ts` now derive origin from `Astro.site` with the same fallback (Phase 06 update).
- JSON-LD in `index.astro`, `collections/index.astro`, `collections/[slug].astro`, `products/[slug].astro` now derive origin from `Astro.site` with the same fallback (Phase 06 update).
- **Launch step:** set `PUBLIC_SITE_URL` to the real origin and rebuild; verify all generated URLs in `dist/` use the production origin.
- `robots.txt` must point `Sitemap:` at the production origin.

## 8. Open Graph metadata

- Per-page titles/descriptions canonical paths via `BaseLayout` props.
- OG image configured on home (`hero-landscape`); social image URL derives from `Astro.site`.
- Twitter card metadata present.
- **Launch step:** verify OG tags with a social preview tool after domain is live; ensure `og:image` absolute URL resolves.

## 9. Image optimization

- Astro `<Image>` components emit WebP with responsive `srcset`/`sizes`, dimensions, lazy/eager + fetchpriority.
- Keep the build pipeline; do not bypass Astro image optimization.
- **Launch step:** verify `/_astro/*` hashed assets are served with long-lived cache headers (host default for hashed assets).

## 10. Font delivery

- Google Fonts (Cormorant Garamond + Inter) via `display=swap` + preconnect.
- **Optional later:** self-host fonts for stricter CSP/performance; not required for launch.

## 11. WhatsApp configuration

- `src/lib/whatsapp.ts` never invents a number; UI renders a clearly disabled placeholder while `PUBLIC_WHATSAPP_NUMBER` is unset/invalid.
- **Launch dependency:** client must provide the business number; set `PUBLIC_WHATSAPP_NUMBER` (digits only, country code + subscriber number) and rebuild.

## 12. Social link placeholders

- Footer "Elsewhere" lists Instagram, Pinterest, Journal as `aria-disabled` placeholders (`title="Social link placeholder"`).
- **Launch dependency:** client must provide real social URLs; replace placeholders with real links only when verified. Do not invent URLs.

## 13. Error pages and fallback behavior

- No custom `src/pages/404.astro` currently; host default 404 page will be served.
- **Optional (recommended):** add `src/pages/404.astro` with brand styling before launch; Astro will emit `404.html`, which Cloudflare Pages/Netlify/Vercel serve for unmatched routes.
- Missing/invalid routes already do not crash (Playwright verified status < 500).
- Client-side motion gate in `BaseLayout` removes `motion-ready` after 3s if GSAP never confirms (prevents invisible content).

## 14. Production headers (host/CDN responsibility)

Required at the edge (configure via `_headers` on Cloudflare/Netlify or `vercel.json`/middleware on Vercel):
- `Strict-Transport-Security` (max-age ≥ 31536000; `includeSubDomains` only after all subdomains support HTTPS; `preload` only as explicit decision)
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY` (or CSP `frame-ancestors`)
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Content-Security-Policy` (define `default-src`, `script-src`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors`; flag `unsafe-eval`/`unsafe-inline`)
- Deny access to `/.git/*`, lockfiles, `package.json`, source maps in production.
- Disable directory indexing.

**Note:** Vercel ignores `_headers`; use `vercel.json` headers or middleware if Vercel is chosen.

## 15. Caching strategy

- Hashed `/_astro/*` assets: long-lived immutable cache.
- HTML pages: short cache with revalidation (host default) or `Cache-Control: public, max-age=0, must-revalidate`.
- Fonts/images: long-lived with cache-busting via hashed filenames where applicable.

## 16. Rollback strategy

- Static site rollback is trivial: redeploy previous build artifact or revert the Git commit and rebuild.
- No database migrations to roll back.
- Feature flags not used (site is static content).
- **Pre-launch:** document the previous successful deployment ID/commit in the host dashboard; keep `dist/` artifact of last good build locally or in CI artifacts.
- Rollback target time: < 5 minutes (redeploy previous build).

## 17. Monitoring and analytics (pending decision)

- No analytics or error reporting is currently wired.
- **If added:** choose a privacy-friendly provider; document data collection in a privacy policy; consider cookie consent requirements (GDPR/CCPA) before enabling.
- Uptime monitoring: configure an external uptime check on the production URL (optional, client decision).

## 18. Git readiness

- Repository is initialized on branch `master` with **no commits**; all files untracked.
- **Do not commit/push/reset/clean** without explicit approval.
- Required before first deploy:
  1. Obtain approval to commit.
  2. Review `git status` and stage only intended files (ensure `.env` is not staged; verify `.gitignore`).
  3. Create an initial commit with a descriptive message.
  4. Push to the chosen Git provider (GitHub/GitLab/Bitbucket) so the host can connect.
  5. Connect the host to the repository's default branch.
- Hosting providers require a Git remote for continuous deployment; manual CLI deploy is possible but loses auto-rebuild on push.

## 19. Launch dependencies (summary)

| Dependency | Owner | Status |
|---|---|---|
| Real production domain | Client | Pending |
| `PUBLIC_SITE_URL` set to production origin | Dev | Pending domain |
| WhatsApp business number | Client | Pending |
| `PUBLIC_WHATSAPP_NUMBER` set | Dev | Pending number |
| Hosting provider selection & account | Client | Pending (recommendation: Cloudflare Pages) |
| Git initial commit + push | Dev (approval) | Pending approval |
| Production security headers | Dev/Host | Pending deploy |
| Optional custom 404 page | Dev | Optional |
| Optional analytics/privacy decision | Client | Pending |
| Email provider (deferred newsletter) | Client | Pending (out of scope for launch) |
| Lighthouse/Core Web Vitals measurement | Dev | Pending (tool not installed) |
| Full screen-reader (AT) pass | QA | Pending |

## 20. Verification of this plan

- Hosting recommendations verified against official Astro/Cloudflare/Vercel/Netlify documentation (2026-12-03).
- Build config verified: `npm run build` PASS (14 pages + sitemap + robots).
- TypeScript: `npx tsc --noEmit` PASS.
- Format: `npm run format:check` PASS.
- No deployment, account creation, domain purchase, or Git history changes performed.
EOF