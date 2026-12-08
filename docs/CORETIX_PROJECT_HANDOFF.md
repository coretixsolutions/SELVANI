# SÉLVANI — Coretix Project Handoff

## Overview

SÉLVANI is a **fictional concept brand** premium static fashion website built as a portfolio demonstration for Coretix Solutions. It is a static-only site with no backend, database, authentication, cart, checkout, or payment functionality. Product enquiries are handled exclusively via WhatsApp.

This document provides all information needed to understand, maintain, or further develop the SÉLVANI website.

---

## 1. Brand and Creative Direction

| Attribute | Detail |
|---|---|
| **Brand direction** | Warm restraint — fewer pieces, clearer form |
| **Tagline** | Quiet by design |
| **Aesthetic** | Editorial, gallery-like, calm; generous whitespace; restrained motion |
| **Colour palette** | Ink, Paper, Stone, Champagne (darkened to `#7a6233` for accessible contrast) |
| **Typography** | Cormorant Garamond (display, OFL) + Inter (body, OFL) |
| **Imagery** | 18 original AI-generated editorial images (WebP-optimized at build) |
| **Copy** | Written for concept; no real client data, testimonials, or measured results |

---

## 2. Technology Stack (verified)

| Layer | Technology | Version | Notes |
|---|---|---|---|
| **Static framework** | Astro | 7.4.14 | `output: 'static'`; no adapter |
| **React integration** | @astrojs/react | 7.1.9 | React 19 islands; `client:visible` only where needed |
| **UI library** | React | 19.3.1 | Functional components + hooks |
| **Styling** | Tailwind CSS | 4.3.5 | `@tailwindcss/vite 4.3.5`; CSS-first `@theme` tokens |
| **Motion** | GSAP 3 | 3.15.1 | Scoped to homepage; reduced-motion gated |
| **Icons** | @lucide/astro | 1.86.0 | |
| **TypeScript** | TypeScript | 7.0.2 | Strict mode; `npx tsc --noEmit` passes |
| **Testing** | @playwright/test | 1.65.2 | 7 E2E suites; `@axe-core/playwright 4.14.1` |
| **Fonts** | Google Fonts | — | Cormorant Garamond + Inter, `display=swap` + preconnect |
| **Images** | Astro `<Image>` | — | WebP with responsive `srcset`/`sizes`, dimensions, lazy/eager + fetchpriority |

---

## 3. Project Structure

### Key Directories

| Directory | Contents |
|---|---|
| `src/pages/` | 15 Astro pages: `/`, `/collections`, `/collections/tailoring`, `/collections/knitwear`, `/collections/outerwear`, 9 `/products/[slug]`, `/sitemap.xml`, `/robots.txt`, `/404` |
| `src/components/` | Header, Footer, Breadcrumbs, EnquireCta, Wordmark, JsonLd, ProductCard, ProductEnquiry (React island) |
| `src/layouts/` | BaseLayout (global meta/canonical/OG/skip/main/motion gate) |
| `src/lib/` | `site.ts`, `whatsapp.ts` (never invents a number; returns `null` when unset) |
| `src/assets/images/` | 18 WebP source files |
| `dist/` | Build output: 15 HTML pages + `sitemap.xml` + `robots.txt` |
| `public/` | Static assets; `_headers`, `_redirects` not yet configured |

### Notable Routes

| Route | Purpose |
|---|---|
| `/` | Homepage — hero, brand intro, collections grid, campaign, philosophy, enquiry |
| `/collections` | Collections overview grid |
| `/collections/{tailoring,knitwear,outerwear}` | Individual collection pages |
| `/products/{the-unlined-blazer,the-column-shirt,the-wide-trouser,the-ribbed-crew,the-merino-cardigan,the-roll-neck,the-long-coat,the-car-coat,the-wool-overcoat}` | 9 product detail pages |
| `/404` | Custom branded 404 page |
| `/sitemap.xml` | Auto-generated sitemap (origin from `Astro.site` with `PUBLIC_SITE_URL` fallback) |
| `/robots.txt` | Auto-generated robots (same fallback) |

---

## 4. How to Run Locally

```bash
# 1. Install dependencies (already installed)
npm install

# 2. Start development server (port 4321)
npm run dev

# 3. Browse to http://localhost:4321

# 4. To build for production
npm run build   # exits 0; produces 15 pages in dist/

# 5. To preview the production build locally
npm run preview -- --port 4321
```

---

## 5. Build and Test Commands

| Command | Purpose | Expected Result |
|---|---|---|
| `npm run build` | Astro static build | Exit 0; 15 pages + sitemap + robots.txt |
| `npx tsc --noEmit` | TypeScript typecheck | Exit 0 (strict mode passes) |
| `npm run format:check` | Prettier format check | All matched files pass |
| `npm audit --audit-level=moderate` | Dependency vulnerability scan | 0 vulnerabilities |
| `npx playwright test` | Playwright E2E + axe-core a11y | 45 passed, 1 skipped |
| Lighthouse | Performance/accessibility/SEO measurement | Scores 98-100 per route (see Phase 07) |

---

## 6. Deployment Recommendation

| Criterion | Recommendation |
|---|---|
| **Hosting** | Cloudflare Pages (static output, free tier, unlimited static assets, `_headers`/`_redirects` support) |
| **Build command** | `npm run build` |
| **Publish directory** | `dist/` |
| **Node version** | >= 22.23.4 (verified: v24.19.0) |
| **Environment variables** | `PUBLIC_SITE_URL` (canonical origin); `PUBLIC_WHATSAPP_NUMBER` (digits only, country code + subscriber) |
| **Headers/redirects** | `_headers` file recommended at `public/_headers` for CSP, HSTS, security headers |
| **404 handling** | Custom `src/pages/404.astro` emits `404.html` served by the host |
| **Custom domain** | Configure via Cloudflare external-zone; `Astro.site` falls back to `https://selvani.example` when unset |
| **Production headers (edge)** | Recommended via `_headers`: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Content-Security-Policy` tuned to actual inline scripts/styles |

### Hosting Alternatives (documented for client decision)

- **Vercel (Pro)** — excellent preview DX; `_headers` ignored; use `vercel.json` headers or middleware.
- **Netlify (Pro)** — automatic 404; credit-based billing; good `_headers` support.

---

## 7. Configuration Requirements

| Variable | Purpose | Format | Status |
|---|---|---|---|
| `PUBLIC_SITE_URL` | Canonical/OG/sitemap/robots/JSON-LD origin | Full origin with scheme, no trailing slash (e.g. `https://www.example.com`) | Pending — set before first deploy |
| `PUBLIC_WHATSAPP_NUMBER` | WhatsApp enquiry number (digits only) | 8–15 digits, country code + subscriber (e.g. `447700900000`) | Pending — client provides |
| `.env.example` | Template with empty values; committed to repo | Empty strings for `PUBLIC_SITE_URL`, `PUBLIC_WHATSAPP_NUMBER` | Present |
| `.env` | Runtime overrides; gitignored; never committed | Same format as `.env.example` | Not present (gitignored) |

### Launch Checklist Summary

| Item | Status |
|---|---|
| Real production domain set via `PUBLIC_SITE_URL` | Pending |
| WhatsApp number configured via `PUBLIC_WHATSAPP_NUMBER` | Pending |
| Custom domain + HTTPS provisioned | Pending |
| Git initial commit & push (connect to host) | Pending |
| Production HTTP headers at edge (CSP, HSTS, etc.) | Pending |
| Full screen-reader (AT) pass | Not yet performed |
| Email provider decision (newsletter deferred) | Pending |
| Real social URLs replacing placeholders | Pending |

---

## 8. Outstanding Decisions and Limitations

| Decision | Current State | Next Step |
|---|---|---|
| **Production domain** | `selvani.example` via `PUBLIC_SITE_URL` fallback | Client to provide; set env var; rebuild |
| **WhatsApp number** | Pending client configuration | Client to provide digits only; set env var; rebuild |
| **Email provider for newsletter** | Deferred (Phase 01 pending decision #6) | Client to decide; implement or leave deferred |
| **Production HTTP headers** | Host/CDN responsibility, not configured in-repo | Configure at deploy edge |
| **Git commit/push** | Repo initialized on `master`, no commits | Obtain approval; create initial commit; push to host |
| **Full WCAG 2.2 AA conformance** | Automated tools: 0 serious/critical; manual AT pass not claimed | Optional: perform manual screen-reader/keyboard audit |
| **Lighthouse/Core Web Vitals** | Lab scores recorded; field CWV not measured | Optional: measure on real devices/post-deploy |
| **Real social URLs** | Footer placeholders (`aria-disabled`, `title="Social link placeholder"`) | Client to provide verified URLs; replace placeholders |
| **Analytics/privacy decision** | None currently wired | Client to decide; if added: document in privacy policy; assess cookie consent |

### Known Limitations (do not claim as complete)

- No e-commerce: no prices, cart, checkout, or payment flow
- No backend, database, or auth
- WhatsApp number is pending client configuration (never fabricated)
- Newsletter section deferred pending email provider selection
- Full WCAG 2.2 AA conformance cannot be claimed without manual AT/screen-reader verification
- Field Core Web Vitals cannot be claimed from lab Lighthouse tests
- Real production domain pending; all canonical/OG URLs use fallback `https://selvani.example`
- No analytics or privacy tracking currently wired
- Git repository: initialized on `master`, no commits; no commit/push/reset/clean performed per AGENTS.md instructions

---

## 9. Contact and Support

This is a **fictional concept brand** portfolio demonstration. No real client results, sales figures, or testimonials exist. For questions about the codebase, refer to the documentation above or the project state file `project_state.md`.
