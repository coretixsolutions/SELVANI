# SÉLVANI — Project State

**Last updated:** 2026-12-03 (Phase 08 — Customer Experience Stress Test, Collection Expansion & Quality Audit)
**Project root:** `D:\Coretix Projects\SELVANI`
**Client:** Coretix Solutions
**Brand status:** Fictional concept brand / portfolio demonstration (not a real client brand).

## 1. Phase status

| Phase                                                                            | Status                                                     |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Phase 00 — Environment & planning                                                | Complete                                                   |
| Phase 01 — Brand foundation & design system                                      | Complete                                                   |
| Phase 02 — Design system & brand identity                                        | Complete                                                   |
| Phase 03 — Core pages & components                                               | Complete (recovery closeout)                               |
| Phase 04 — Full QA & quality refinement                                          | Complete (PASS with PENDING items)                         |
| Phase 05 — Production readiness & portfolio packaging                            | Complete (PASS with PENDING items)                         |
| Phase 06 — Deployment preparation & launch planning                              | Complete (PASS — preparation only)                         |
| Phase 07 — Final launch gate & portfolio handoff                                 | Complete (PASS — verification/handoff only; no deploy)     |
| Phase 08 — Customer experience stress test, collection expansion & quality audit | Complete (PASS — 68 E2E, 0 axe serious/critical, 21 pages) |\n| Phase 09 — Launch configuration readiness & final pre-deployment QA | PENDING (in progress — config audit, WhatsApp readiness, domain/SEO readiness, social/newsletter readiness, security/hosting review, final regression, deliverables created) |

## 2. Product rules (hard constraints)

- Static site only; no backend, database, auth, admin, cart, checkout, or payment.
- No displayed prices.
- Product enquiries via WhatsApp only.
- WhatsApp number is **pending configuration**; never fabricated. `PUBLIC_WHATSAPP_NUMBER` unset in committed env; `.env.example` documents it.
- No invented brand content, product data, or contact details.
- Newsletter section **deferred** pending email-provider selection (Phase 01 pending decision #6); not implemented.

## 3. Technology stack (verified)

- Astro 7.4.14 (static output)
- @astrojs/react 7.1.9, React 19.3.1, React DOM 19.3.1
- TypeScript 7.0.2 (strict)
- Tailwind CSS 4.3.5 + @tailwindcss/vite 4.3.5
- GSAP 3.15.1 + @gsap/react 2.1.2 (ScrollTrigger)
- @lucide/astro 1.86.0
- Prettier 3.10.1 + prettier-plugin-astro 1.1.2
- Phase 05 additions: @playwright/test 1.65.2, @axe-core/playwright 4.14.1 (devDependencies)
- Phase 07 additions: `src/pages/404.astro` (branded custom 404 page); `.gitignore` updated

Node v24.19.0, npm 11.17.0, Git 2.56.1.

## 4. Architecture & implementation

- **Output:** static (`output: 'static'`), 21 HTML pages + `sitemap.xml` + `robots.txt`.
- **Collections:** 5 (Tailoring, Knitwear, Outerwear, Essentials, Evening) — expanded in Phase 08.
- **Products:** 13 (9 original + 4 new).
- **Config:** `astro.config.mjs` — site origin from `PUBLIC_SITE_URL` (fallback `https://selvani.example` in `BaseLayout`).
- **Pages:** `/`, `/collections`, `/collections/[slug]` (5 collections), `/products/[slug]` (13 products), `/sitemap.xml`, `/robots.txt`, `/404`.
- **Components:** Header (sticky, overlay, mobile menu with focus trap), Footer, Breadcrumbs, ProductCard, EnquireCta, Wordmark, JsonLd, ProductEnquiry (React island, `client:visible`).
- **Homepage sections:** Hero, BrandIntro, Collections, Campaign, Philosophy, Enquire.
- **Data:** `src/data/collections.ts`, `src/data/products.ts`, `src/data/types.ts`.
- **Lib:** `src/lib/site.ts`, `src/lib/whatsapp.ts`, `src/lib/gsap.ts`.
- **Styles:** `src/styles/global.css` — Tailwind 4 `@theme` tokens, focus outline (`--color-champagne-deep`), reduced-motion handling.
- **Assets:** 18 WebP-responsive source images in `src/assets/images/`.

## 5. SEO & metadata

- Per-page titles, descriptions, canonical URLs (fallback domain `selvani.example`).
- Open Graph metadata + OG image on home.
- JSON-LD: WebSite + Organization on home; collection/product pages include structured data.
- `sitemap.xml.ts`, `robots.txt.ts` endpoints generated and verified; now derive origin from `Astro.site` (Phase 06/07).
- JSON-LD URLs in `index.astro`, `collections/index.astro`, `collections/[slug].astro`, `products/[slug].astro` now derive origin from `Astro.site` (Phase 06).
- Internal link check: 0 broken.
- Custom 404 page: `src/pages/404.astro` with brand styling; emits `404.html`.

## 6. Accessibility work

- Contrast fixes: small text bumped to `text-ink/65` / `text-paper/55`+; champagne accent darkened `#a8874a` → `#7a6233`; focus outline uses accessible color.
- Skip link + `<main>` landmark + nav landmarks in `BaseLayout.astro`.
- Reduced-motion CSS + GSAP gating.
- Phase 05 automated axe-core (Chromium) on `/`, `/collections`, `/collections/tailoring`, `/products/the-unlined-blazer`: 0 serious/critical violations.
- Manual screen-reader/keyboard pass partially covered by Playwright keyboard tests; full AT verification still pending (not claimed).
- Axe-core (Playwright, across 4 engines × 3 viewports): 0 serious/critical.

## 7. Testing

- **Unit/component:** none (no test infra beyond E2E).
- **E2E (Playwright 1.65.2, Chromium):** 68 passed, 2 skipped across desktop + mobile projects (Phase 08: +23 tests including WhatsApp regression and collection expansion).
  - Suites: home, collections navigation, product detail, mobile menu, internal links, axe-core a11y, reduced motion, missing routes.
- **Commands:** `npm run build` PASS (21 pages + sitemap + robots, exit 0); `npx tsc --noEmit` PASS (exit 0); `npm run format:check` PASS (all matched files); `npm audit` PASS (0 vulnerabilities).
- **Known limitation:** `astro check` (TS 7.0.2 vs Astro's TS 6 requirement) not runnable; documented, not fixed.
- **Lighthouse:** not installed for field CWV; lab scores recorded in Phase 07 (98-100 across 6 routes).

## 8. Security review (Phase 05)

- `npm audit`: 0 vulnerabilities.
- No hardcoded secrets; `.env` gitignored; only `.env.example` template committed.
- All `target="_blank"` links use `rel="noopener noreferrer"`.
- No backend endpoints; static output only.
- Preview/production headers (CSP/HSTS/etc.) not configured in-repo (static hosting responsibility) — documented as deployment dependency.

## 9. Pending decisions / launch dependencies

- Real production domain (currently `selvani.example` placeholder, configurable via `PUBLIC_SITE_URL`). **PENDING** — client to configure; set `PUBLIC_SITE_URL` and rebuild; verify `selvani.example` is absent from `dist/` output.
- WhatsApp business number (`PUBLIC_WHATSAPP_NUMBER`). **PENDING** — client to provide digits only; set env var; rebuild; verify active CTA and message encoding.
- Email provider selection for deferred newsletter section. **PENDING** — out of scope for launch; decision recorded in `docs/DEVELOPMENT_LOG.md`.
- Hosting provider selection (recommendation: Cloudflare Pages — see `docs/DEPLOYMENT_PLAN.md`). **PENDING** — client to select and account.
- Git repository: initialized (branch `master`) but **no commits**; working tree entirely untracked. Per AGENTS.md instructions, do not init/commit/push/reset/clean; state recorded, not changed.
- Full screen-reader (AT) pass not performed — not claimed.
- Real social URLs (Instagram/Pinterest/Journal) replacing footer placeholders — **PENDING** — client to provide; replace placeholder `<span>` elements with real `<a>` links.
- Analytics/privacy decision (none currently wired). **PENDING** — client to decide whether to add analytics; if added: document data collection in privacy policy; assess cookie consent (GDPR/CCPA).

## 10. Files created/changed in Phase 06

- `docs/DEPLOYMENT_PLAN.md` (new)
- `docs/LAUNCH_CHECKLIST.md` (new)
- `docs/PRODUCTION_CONFIGURATION.md` (new)
- `src/pages/sitemap.xml.ts` (origin from `Astro.site`)
- `src/pages/robots.txt.ts` (origin from `Astro.site`)
- `src/pages/index.astro` (JSON-LD origin from `Astro.site`)
- `src/pages/collections/index.astro` (JSON-LD origin from `Astro.site`)
- `src/pages/collections/[slug].astro` (JSON-LD origin from `Astro.site`)
- `src/pages/products/[slug].astro` (JSON-LD origin from `Astro.site`)
- `project_state.md` (updated)
- `docs/DEVELOPMENT_LOG.md` (updated)

## 11. Files created/changed in Phase 07

- `docs/PHASE_07_FINAL_LAUNCH_GATE.md` (new)
- `docs/CORETIX_PROJECT_HANDOFF.md` (new)
- `src/pages/404.astro` (new — branded custom 404 page)
- `.gitignore` updated (`.lighthouse-tmp/` entry)

## 12. Files created/changed in Phase 05

- `project_state.md` (new)
- `playwright.config.ts` (new)
- `tests/e2e/*.spec.ts` (new: home, navigation, mobile-menu, internal-links, a11y, reduced-motion, missing-routes)
- `src/components/Header.astro` (opacity tweak for pending nav link contrast)
- `docs/PHASE_05_PRODUCTION_READINESS.md` (new)
- `docs/PORTFOLIO_CASE_STUDY.md` (new)
- `docs/DEVELOPMENT_LOG.md`, `docs/QA_CHECKLIST.md` (updated)
- `package.json` / `package-lock.json` (Playwright + axe devDependencies)

## 13. Project state summary

Phase 07 complete: verification and handoff only. No deployment performed. Build, typecheck, format, E2E, axe-core, npm audit all PASS. Cross-browser smoke test across Chromium/Firefox/WebKit/Edge at 3 viewports × 5 routes each passes (0 failures). Custom 404 page added. All outstanding launch dependencies documented; none resolved (client-provided: domain, WhatsApp number, social URLs). Git repo initialized on `master` with no commits; no commit/push/reset/clean performed per AGENTS.md. 404 page increases build from 14 to 15 pages. Lighthouse lab scores 98-100 across 6 routes. No external services configured, no credentials exposed. Stop here — actual deployment requires separate explicit authorization.

EOF
echo done
