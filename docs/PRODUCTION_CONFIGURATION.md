# SÉLVANI — Production Configuration (Phase 06)

**Date:** 2026-12-03  
**Phase:** 06 (preparation only — no deployment performed)  
**Status:** Prepared; no live services configured.

This document records the **current, verified production configuration state** of the repository and the steps required to make it production-ready. It does not configure any live service.

---

## 1. Build configuration

- File: `astro.config.mjs`
- `output: 'static'` — fully static, no adapter.
- `site`: `process.env.PUBLIC_SITE_URL || undefined`.
- Integrations: `@astrojs/react`.
- Vite plugins: `@tailwindcss/vite`.
- Dev server port: 4321.
- **Action required:** set `PUBLIC_SITE_URL` to the production origin before building for deploy.

## 2. TypeScript / tooling

- `tsconfig.json` extends `astro/tsconfigs/strict`; strict mode; path aliases (`@/*`, `@data/*`, etc.).
- `npm run typecheck` runs `astro check` (unavailable with TS 7.0.2 — tooling limitation, documented).
- `npx tsc --noEmit` is the working typecheck (PASS).

## 3. Environment variables

| Variable | Purpose | Format | Status |
|---|---|---|---|
| `PUBLIC_WHATSAPP_NUMBER` | WhatsApp enquiry number | Digits only, country code + subscriber (e.g. `447700900000`), 8–15 digits | Pending client |
| `PUBLIC_SITE_URL` | Origin for canonical/OG/sitemap/robots/JSON-LD | Full origin with scheme, no trailing slash (e.g. `https://www.example.com`) | Pending real domain |

- Template: `.env.example` (empty values, committed).
- Runtime file: `.env` (gitignored, never committed).
- Astro inlines `PUBLIC_*` at build time; set in host env before build.

## 4. Origin handling (canonical / OG / JSON-LD / sitemap / robots)

- `BaseLayout.astro`: `const site = Astro.site ?? new URL('https://selvani.example');` — fallback placeholder origin.
- `sitemap.xml.ts`: derives origin from `Astro.site` with same fallback (Phase 06).
- `robots.txt.ts`: derives origin from `Astro.site` with same fallback (Phase 06).
- `index.astro`, `collections/index.astro`, `collections/[slug].astro`, `products/[slug].astro`: JSON-LD URLs derive from `Astro.site` with same fallback (Phase 06).
- **Launch step:** set `PUBLIC_SITE_URL`, rebuild, and grep `dist/` for `selvani.example` to confirm zero occurrences in generated output.

## 5. Metadata & SEO

- Per-page `title`, `description`, canonical (`canonicalPath`), OG type, OG image/alt, Twitter card in `BaseLayout`.
- Home: title `SÉLVANI — Quiet by design.`; OG image (hero-landscape); JSON-LD WebSite + Organization.
- Collections/product pages: JSON-LD CollectionPage/Product/BreadcrumbList/ItemList.
- `sitemap.xml` and `robots.txt` generated at build.
- Internal link check: 0 broken (Playwright).
- **Pending:** real domain; OG preview verification post-launch.

## 6. Image optimization

- Source images in `src/assets/images/` (18 WebP source files).
- Astro `<Image>` outputs WebP with responsive `srcset`/`sizes`, dimensions, lazy/eager + fetchpriority.
- **Launch step:** confirm `/_astro/*` hashed assets served with long-lived immutable cache.

## 7. Font delivery

- Google Fonts: Cormorant Garamond (400/500/600) + Inter (400/500), `display=swap`, preconnect to `fonts.googleapis.com` and `fonts.gstatic.com`.
- **Optional:** self-host fonts for stricter CSP; not required for launch.

## 8. WhatsApp configuration

- `src/lib/whatsapp.ts`: validates number (8–15 digits); returns `null` when unset/invalid; UI renders disabled placeholder with `aria-disabled` and explanatory text.
- `ProductEnquiry.tsx` receives `whatsappNumber` from `import.meta.env.PUBLIC_WHATSAPP_NUMBER`.
- Enquiry message includes product, collection, size, colour, note; capped at 600 chars.
- **Launch dependency:** client provides number; set env var; rebuild; verify active button.

## 9. Social link placeholders

- Footer "Elsewhere": Instagram, Pinterest, Journal rendered as non-interactive `span` with `aria-disabled="true"` and `title="Social link placeholder"`.
- **Launch dependency:** client provides verified URLs; replace placeholders only when real.

## 10. Error pages & fallback behavior

- No custom `src/pages/404.astro`; host default 404 served.
- **Recommended (optional):** add `src/pages/404.astro` with brand styling; Astro emits `404.html`, served by Cloudflare Pages/Netlify/Vercel for unmatched routes.
- Missing/invalid routes verified not to crash (Playwright, status < 500).
- Motion gate in `BaseLayout` removes `motion-ready` after 3s if GSAP never confirms (prevents invisible content under reduced/failed JS).

## 11. Security headers (host/CDN responsibility)

Configure at the edge (via `_headers` on Cloudflare/Netlify or `vercel.json`/middleware on Vercel):

```
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://fonts.googleapis.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data:; font-src 'self' https://fonts.gstatic.com; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'
```

Note: CSP must be tuned to actual inline scripts/styles and font hosts; test before enforcing. `unsafe-inline` may be required for Astro inline scripts; prefer nonces/hashes where feasible.

Additional:
- Deny access to `/.git/*`, `/.env*`, lockfiles, `package.json`, source maps.
- Disable directory indexing.
- HSTS `includeSubDomains` only after all subdomains support HTTPS; `preload` only as explicit decision.

## 12. Caching

- Hashed `/_astro/*` assets: long-lived immutable (`Cache-Control: public, max-age=31536000, immutable`).
- HTML: short cache with revalidation.
- Fonts/images: long-lived where hashed.

## 13. Git & ignore rules

- `.gitignore`: node_modules, dist, .astro, .env*, logs, OS/editor files.
- Git state: initialized on `master`, no commits, all files untracked (recorded, not changed).
- **Launch step:** commit only after approval; verify `.env` not staged.

## 14. Accessibility configuration

- Skip link + `<main>` landmark + nav landmarks in `BaseLayout`.
- Focus outline uses `--color-champagne-deep` (`#7a6233`).
- Reduced-motion CSS + GSAP gating.
- Axe-core (automated): 0 serious/critical on 4 routes × 2 viewports.
- **Not claimed:** full WCAG 2.2 AA (manual AT pass pending).

## 15. Analytics / monitoring (pending decision)

- None currently wired.
- If added: document in privacy policy; assess cookie consent; prefer privacy-friendly provider.

## 16. Files changed in Phase 06

- `src/pages/sitemap.xml.ts` — origin derived from `Astro.site`.
- `src/pages/robots.txt.ts` — origin derived from `Astro.site`.
- `src/pages/index.astro` — JSON-LD URLs derived from `Astro.site`.
- `src/pages/collections/index.astro` — JSON-LD URLs derived from `Astro.site`.
- `src/pages/collections/[slug].astro` — `siteBase` derived from `Astro.site`.
- `src/pages/products/[slug].astro` — `siteBase` derived from `Astro.site`.
- `docs/DEPLOYMENT_PLAN.md` (new).
- `docs/LAUNCH_CHECKLIST.md` (new).
- `docs/PRODUCTION_CONFIGURATION.md` (new).
- `project_state.md` (updated).
- `docs/DEVELOPMENT_LOG.md` (updated).

## 17. Verification

- `npm run build`: PASS (14 pages + sitemap + robots, exit 0).
- `npx tsc --noEmit`: PASS (exit 0).
- `npm run format:check`: PASS (all matched files).
- Playwright: PASS (45 passed, 1 skipped).
- No deployment, account creation, domain purchase, or Git history changes performed.
EOF