# SÉLVANI — QA Checklist (Phase 00)

Mark each item PASS / FAIL / PENDING. Phase 00 must be approved before Phase 01.

## A. Environment

- [PASS] OS identified (Windows / Git Bash)
- [PASS] Current VS Code workspace identified and matches `D:\Coretix Projects\SELVANI`
- [PASS] Node.js v24.19.0 installed
- [PASS] npm 11.17.0 installed
- [PASS] Git 2.56.1 installed
- [PASS] Disk space sufficient (217G available)
- [PASS] No existing project files overwritten
- [PENDING] Git repository initialized in project (not performed; awaiting approval)

## B. Agents

- [PASS] Glyph Cluster capabilities verified by direct observation
- [PENDING] Nemotron 3.5 Lightning capabilities verified (evidence requested)
- [PASS] Primary/secondary recommendation provided (preliminary; final pending Nemotron evidence)

## C. Skills

- [PASS] User skill source located via filesystem search (no guessed paths)
- [PASS] All 1046 skills inventoried with name, source, destination, purpose, supporting files, license, status
- [PASS] 6276 supporting files copied with structure preserved
- [PASS] Integrity verified (SHA-256: 0 missing, 0 mismatch, 0 extra)
- [PASS] Exclusions applied (none present in source; verified)
- [PASS] Duplicates/collisions detected (0 within source; 0 with destination)
- [PASS] Licensing concerns flagged (see SKILLS_INVENTORY.md)
- [PASS] Source directory not modified
- [PASS] `.claude/skills` identified as symlink duplicate and not re-migrated

## D. Workspace & Documentation

- [PASS] Project workspace `SELVANI` established at `D:\Coretix Projects\SELVANI`
- [PASS] `docs/PROJECT_BRIEF.md` created
- [PASS] `docs/ENVIRONMENT_AUDIT.md` created
- [PASS] `docs/AGENT_COMPARISON.md` created
- [PASS] `docs/SKILLS_INVENTORY.md` created
- [PASS] `docs/DEVELOPMENT_LOG.md` created
- [PASS] `docs/QA_CHECKLIST.md` created
- [PASS] `docs/SKILLS_MIGRATION_MANIFEST.json` created
- [PASS] `AGENTS.md` created at project root

## E. Product Requirements Recorded

- [PASS] Static website
- [PASS] Premium fashion brand
- [PASS] No displayed prices
- [PASS] No payment gateway
- [PASS] No checkout
- [PASS] Product enquiries via WhatsApp only
- [PASS] No backend/database required
- [PENDING] WhatsApp number (pending client configuration — not invented)

## F. Architecture Recommendation (verified, not installed)

- [PASS] Astro 7.4.14 verified (Node >=22.23.4 satisfied by v24.19.0)
- [PASS] @astrojs/react 7.1.9 verified (React 19.3.1 in peer range)
- [PASS] Tailwind CSS 4.3.5 verified (@tailwindcss/vite 4.3.5; Vite 8 compatible)
- [PASS] GSAP 3.15.1 + @gsap/react 2.1.2 verified (ScrollTrigger available)
- [PASS] @lucide/astro 1.86.0 verified
- [PASS] TypeScript 7.0.2 available (compatibility with Astro to verify at install)
- [PASS] No dependencies installed (Phase 00 rule honored)
- [PASS] No application code/pages/components/mockups generated (Phase 00 rule honored)

## G. Restrictions Honored

- [PASS] No website pages, components, mockups, or designs generated
- [PASS] No packages installed
- [PASS] Original skills directory not modified
- [PASS] No credentials/secrets exposed in reports
- [PASS] No errors silently skipped (migration 0 failures; all reported)
- [PASS] No destructive changes
- [PASS] Audit trail maintained

## Phase 00 Status

**Overall: PASS with PENDING items (git init, Nemotron evidence, WhatsApp number).**  
Phase 01 may begin only after explicit approval and resolution of pending items (or acceptance of pending state).
## Phase 05 — Production Readiness

### Browser & E2E testing
- [PASS] Playwright 1.65.2 + @axe-core/playwright 4.14.1 installed (dev) after version verification
- [PASS] Chromium browser installed locally
- [PASS] `playwright.config.ts` created (desktop + mobile projects)
- [PASS] 7 E2E suites created (`tests/e2e/`)
- [PASS] Playwright run: 45 passed, 1 skipped
- [PASS] Internal links: 0 broken (automated)
- [PASS] Mobile menu open/close + navigation
- [PASS] Reduced-motion behavior verified
- [PASS] Missing/invalid routes do not crash (status < 500)

### Accessibility (automated)
- [PASS] Axe-core: 0 serious/critical on `/`, `/collections`, `/collections/tailoring`, `/products/the-unlined-blazer` (×2 viewports)
- [PASS] Pending nav-link contrast fixed (opacity 0.5→0.7)
- [PENDING] Full WCAG 2.2 AA (manual AT/keyboard deep pass) — not claimed

### Security
- [PASS] `npm audit`: 0 vulnerabilities
- [PASS] No hardcoded secrets; `.env` gitignored
- [PASS] External links use `rel="noopener noreferrer"`
- [PASS] Static output only; no endpoints/auth/DB
- [PENDING] Production HTTP headers (host/CDN responsibility)

### SEO & production output
- [PASS] Canonical + OG + JSON-LD verified in `dist/`
- [PASS] JSON-LD parses (WebSite + Organization)
- [PASS] sitemap.xml + robots.txt generated
- [PASS] WebP responsive images with srcset/sizes
- [PASS] 14 HTML pages built
- [PENDING] Lighthouse not installed (no scores)
- [PENDING] Real domain (currently `selvani.example`)

### Portfolio
- [PASS] `docs/PORTFOLIO_CASE_STUDY.md` created
- [PASS] `docs/PHASE_05_PRODUCTION_READINESS.md` created
- [PASS] `project_state.md` created and updated

### Git
- [PASS] State recorded: initialized, branch `master`, no commits, all files untracked
- [PENDING] Commit (approval required; not performed)

## Phase 04 — Full Website QA

### Routes & devices
- [PASS] `/` inspected (desktop/tablet/mobile screenshots)
- [PASS] `/collections` inspected
- [PASS] `/collections/{tailoring,knitwear,outerwear}` inspected
- [PASS] `/products/{sample}` inspected
- [PASS] All internal page links valid (0 broken)
- [PASS] Mobile menu markup + focus trap present

### Accessibility
- [PASS] Skip link + `<main>` landmark present
- [PASS] Heading hierarchy (h1 per page) verified
- [PASS] Image alt text present (decorative hero portrait alt="")
- [PASS] Contrast fixes applied (text-ink/65+, paper/55+ on dark)
- [PASS] Champagne accent darkened to accessible `#7a6233`
- [PASS] Focus outline uses accessible color
- [PASS] Reduced-motion CSS + GSAP gating verified
- [PENDING] Full WCAG 2.2 AA audit with axe-core not run (tooling not installed) — manual review only

### SEO
- [PASS] Titles/meta present; home title includes brand
- [PASS] Canonical + OG URLs render (fallback domain)
- [PASS] JSON-LD valid on home/collections/product
- [PASS] sitemap.xml + robots.txt generated
- [PENDING] Production domain still placeholder (`selvani.example`)

### Performance
- [PASS] WebP responsive images with dimensions
- [PASS] Lazy/eager + fetchpriority set
- [PASS] Fonts display=swap + preconnect
- [PASS] No new dependencies

### Verification
- [PASS] `npm run build` (exit 0)
- [PASS] `npx tsc --noEmit` (exit 0)
- [PASS] `npm run format:check` (exit 0)
- [PENDING] `astro check` (TS 7 incompatibility, documented)

## Phase 07 Verification Summary

| Item | Result |
|---|---|
| `npm run build` | PASS — 15 pages (incl. 404), exit 0 |
| `npx tsc --noEmit` | PASS — exit 0 |
| `npm run format:check` | PASS — all matched files |
| Playwright E2E | PASS — 45 passed, 1 skipped |
| Axe-core (automated) | PASS — 0 serious/critical on 4 routes × 2 viewports |
| `npm audit --audit-level=moderate` | PASS — 0 vulnerabilities |
| Lighthouse (6 routes, desktop+mobile) | PASS — Perf 98-100, Accessibility 100, BP 100, SEO 100; LCP 0.5-2.1s, CLS 0 |
| Cross-browser (4 engines × 3 viewports × 5 routes) | PASS — 0 failures, 0 overflow, 0 broken images |
| Custom 404 page (`src/pages/404.astro`) | PASS — branded page emitted; Astro emits `404.html` |
| Git status | PENDING — repo initialized on `master`, no commits; no commit/push/reset/clean per AGENTS.md |
| Real production domain (`PUBLIC_SITE_URL`) | PENDING — client to provide |
| WhatsApp number (`PUBLIC_WHATSAPP_NUMBER`) | PENDING — client to provide digits only |
| Full screen-reader (AT) pass | PENDING — not claimed without evidence |
| Real social URLs replacing placeholders | PENDING — client to provide verified URLs |
| Production HTTP headers (CSP, HSTS, etc.) | PENDING — host/CDN responsibility post-deploy |

**Overall Phase 07: VERIFICATION COMPLETE (handoff only, no deployment)**
,