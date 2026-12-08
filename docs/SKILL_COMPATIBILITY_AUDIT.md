# SÉLVANI — Skill Compatibility & Intelligence Audit (Phase 00.5)

**Phase:** 00.5 (Audit & Planning)  
**Date:** 2026-12-03  
**Auditor:** Glyph Cluster  
**Project:** `D:\Coretix Projects\SELVANI`  
**Skills source:** `D:\Coretix Projects\SELVANI\.agents\skills\` (migrated Phase 00 from `D:\insignia Tally invoice App\.agents\skills\`)  
**Scope:** Audit and planning only. No website development, no package installation, no skill file modification/move/delete, no git init.

---

## 1. Methodology

### 1.1 Inventory baseline
- Used Phase 00 manifest (`docs/SKILLS_MIGRATION_MANIFEST.json`) and inventory (`docs/SKILLS_INVENTORY.md`) as the authoritative installed set.
- Confirmed installed count: **1,046 skill directories**, **6,276 files**, 76 MB, SHA-256 verified in Phase 00.

### 1.2 Automated triage (all 1,046 skills)
- Read every `SKILL.md` frontmatter/body with a deterministic Python triage script (read-only; no skill files modified).
- Scored each skill against six relevance categories using keyword hit counts: `brand_creative`, `website_design`, `frontend_dev`, `motion`, `quality`, `content_marketing`.
- Flagged stack-mismatch signals (Angular/Vue/Svelte/Flutter/Django/Rails/Laravel/WordPress/Next.js/Nuxt/Remix etc.) and captured license metadata.
- **Triage result:** 364 skills scored >=2 in at least one category; 185 shortlisted for closer review by score/name heuristics.

### 1.3 Deep-read evaluation (shortlisted set)
- Deep-read frontmatter + body head + dependency/requirements sections for **51 high-priority skills** directly relevant to SÉLVANI's stack and categories (brand, design, Astro/React/TS/Tailwind, GSAP/motion, SEO/a11y/perf/quality, content/copywriting).
- Additional targeted reads performed for specific candidates discovered during triage.
- For skills not deep-read, classification is based on triage metadata + description + license; marked as `NEEDS REVIEW` where evidence is insufficient.

### 1.4 Evaluation criteria
Each shortlisted skill evaluated on:
- **Purpose/instructions** — what the skill actually does (from SKILL.md), not folder name.
- **Required tools/dependencies** — scripts, MCP/browser, external APIs, paid services, package installs.
- **Stack compatibility** — fit with Astro 7.x + React 19.x + TypeScript + Tailwind CSS 4 + GSAP/ScrollTrigger + Lucide, static site, no backend/db/pricing/checkout/accounts, WhatsApp enquiries only.
- **Conflicts** — overlaps, contradictory guidance, stack assumptions.
- **License/commercial-use concern** — evidence from frontmatter only; no legal determination claimed.
- **Recommendation** — `USE`, `OPTIONAL`, `AVOID`, or `NEEDS REVIEW`.

### 1.5 Limitations
- 1,046 skills cannot be fully human-equivalent reviewed line-by-line in one pass; triage covered all, deep-read covered priority set. Non-shortlisted skills are default **AVOID/NOT RELEVANT** for SÉLVANI unless later needed.
- License metadata is frontmatter-declared; some skills have no license or ambiguous license text. Commercial-use compatibility is **not asserted** without evidence.
- No scripts inside skills were executed. No dependencies installed.

---

## 2. Audit Summary

| Metric | Count | Status |
|---|---:|---|
| Total installed skills audited (triage) | 1,046 | PASS |
| Skills with relevance score >=2 (any category) | 364 | PASS |
| Shortlisted for close review | 185 | PASS |
| Deep-read (frontmatter+body+deps) | 51 | PASS |
| Recommended USE (core/phase-specific) | 18 | PASS |
| Recommended OPTIONAL | 14 | PASS |
| Recommended AVOID (for this project) | 1,006 | PASS |
| NEEDS REVIEW | 8 | PENDING |

---

## 3. Category Findings

### 3.1 Brand & Creative Direction (37 triage hits)
**Strongest fits:** `brand-guidelines`, `brand-voice`, `brand-discovery`, `design-system` (audit mode), `frontend-design-direction`.  
**Gaps/risks:** Many "brand" skills are generic marketing or SaaS-oriented; SÉLVANI needs premium fashion editorial direction, not generic startup branding. `brand-discovery` is interview-heavy (multi-session) — useful if client brand inputs are missing, but not a coding skill.  
**License concerns:** `brand-guidelines` MIT; `brand-discovery` no license declared; `brand-voice` no license declared.

### 3.2 Website Design (32 triage hits)
**Strongest fits:** `ui-design-system`, `design-system`, `frontend-design-direction`, `frontend-ui-engineering`, `design-qa`, `landing` (with caution — single-file HTML output, not Astro).  
**Risks:** `landing`/`landing-page-generator` produce formats that conflict with Astro component architecture; use as reference for copy/structure, not as output target. `epic-design` is broad; may overlap.

### 3.3 Frontend Development (150 triage hits)
**Strongest fits:** `senior-frontend` (React/Next.js/Tailwind focus — partially applicable), `frontend-patterns`, `react-patterns`, `react-performance`, `typescript-patterns`, `vite-patterns`, `frontend-ui-engineering`.  
**Critical gap:** No dedicated Astro skill found in installed set except `astro-seo` and `astropy` (astropy is astronomy — irrelevant). Astro patterns must come from official docs / agent knowledge verified at implementation.  
**Stack mismatch risk:** Many frontend skills assume Next.js/Remix/Vue/Angular. Must filter Next.js-specific advice (RSC, Server Actions, `next/image`, App Router) when working in Astro.

### 3.4 Motion & Interaction (47 triage hits)
**Strongest fits:** `motion-foundations`, `motion-patterns`, `motion-advanced` (React/motion.dev oriented but principles transferable), GSAP guidance must be verified against GSAP docs.  
**Risks:** `motion-*` skills explicitly target `motion/react` (formerly Framer Motion) — **not the same as GSAP**. Useful for motion principles/tokens/accessibility, but API/patterns conflict with GSAP+ScrollTrigger. Must not mix `motion/react` and GSAP without deliberate architecture.  
**No GSAP-specific skill found** in installed set.

### 3.5 Quality & Optimization (149 triage hits)
**Strongest fits:** `a11y-audit`, `accessibility`, `accessibility-engineering`, `frontend-a11y`, `seo-audit`, `astro-seo`, `schema-markup`, `site-architecture`, `performance-optimization`, `design-qa`, `browser-testing-with-devtools`, `e2e-testing` (optional).  
**Risks:** `astro-seo` depends on `@jdevalk/astro-seo-graph` routing and assumes Astro site — good fit, but verify package/license/need before adoption. `web-perimeter-owasp-2025-audit` is security-oriented; less relevant for static no-backend site but useful for headers/deploy checklist.

### 3.6 Content & Marketing (135 triage hits)
**Strongest fits:** `copywriting`, `content-humanizer`, `brand-voice`, `content-strategy` (light), `page-cro` (careful — conversion focus must not introduce pricing/checkout patterns).  
**Risks:** Many marketing skills assume SaaS funnels, lead-gen forms, pricing pages, email capture — all conflict with "no checkout, no pricing, WhatsApp only". Use only for tone/structure; strip conversion mechanics that violate product rules.

---

## 4. Deep-Read Skill Evaluations (priority shortlist)

| Skill | Purpose (actual) | Key deps/tools | Stack fit | Conflicts / risks | License | Rec |
|---|---|---|---|---|---|---|
| `ui-design-system` | Generate tokens, palettes, typography scales, component docs, handoff; includes Python script `design_token_generator.py` | Python script; outputs CSS/JSON/SCSS | Good for token planning; Tailwind 4 uses CSS-first tokens — adapt output | Script-driven; may generate non-Tailwind4 conventions | No license declared | **OPTIONAL** |
| `design-system` (ECC) | Generate/audit design system: extract tokens, DESIGN.md, preview HTML, 10-dimension visual audit, AI-slop detection | Browser MCP for competitor research (optional) | Good for audit/consistency; stack-agnostic | "Generate" mode may create files — use audit/guidance mode only in planning | No license (origin ECC) | **USE** (audit/guidance) |
| `frontend-design-direction` | ECC design direction: purpose/audience/tone/memorable detail, evidence contract, avoid generic AI aesthetic | None | Excellent fit for premium fashion UI direction | Says "install canonical Anthropic frontend-design" — external; not required | No license (community salvage) | **USE** |
| `frontend-ui-engineering` | Production-quality accessible responsive UI; component architecture, composition, verification | Project test/lint commands | Good; React-oriented but principles apply to Astro+React islands | React/TSX examples assume React project structure | No license declared | **USE** |
| `frontend-patterns` | React/Next.js patterns, state, SWR/RQ, forms, perf | None | Partial — React patterns useful for islands; avoid Next.js specifics | Next.js/SWR/RSC assumptions | No license (origin ECC) | **OPTIONAL** |
| `frontend-a11y` | React/Next.js a11y patterns: labels, ARIA, keyboard, focus, modals/forms | None | Good for React islands; general a11y applies to Astro too | React-specific examples | No license (community) | **USE** |
| `senior-frontend` | React/Next.js/TS/Tailwind scaffolding, component gen, bundle analysis, perf | Python scripts (`frontend_scaffolder.py`, `component_generator.py`, `bundle_analyzer.py`) | Partial — Next.js/Vite scaffolding conflicts with Astro; review patterns useful | **Conflicts:** scaffolds Next.js/React+Vite, not Astro. Do not run scaffolder. | No license declared | **OPTIONAL** (patterns only) |
| `landing` | Single-file premium HTML landing page with GSAP/CSS 3D | `brand_palette_validator.py`, `html_validator.py`; outputs single HTML | **Poor fit for implementation** — conflicts with Astro multi-page/component architecture | Output format is single HTML file; not Astro. Useful only as motion/copy reference. | MIT | **AVOID** (for build; ref only) |
| `landing-page-generator` | Next.js TSX + Tailwind landing pages, PAS/AIDA/BAB, SEO | `landing_page_scaffolder.py` | **Poor fit** — Next.js TSX output, conversion/lead-gen assumptions | Conflicts with Astro; may introduce lead-gen/pricing patterns | No license declared | **AVOID** |
| `page-cro` | Conversion optimization for marketing pages | None | Partial — useful for CTA hierarchy; but no pricing/checkout/forms beyond WhatsApp | May push lead-gen patterns conflicting with WhatsApp-only/no-checkout | MIT | **OPTIONAL** (with constraints) |
| `form-cro` | Form optimization | None | **Low fit** — no backend/forms beyond simple WhatsApp CTA; static site | Encourages forms/lead capture not in scope | MIT | **AVOID** |
| `popup-cro` | Popup/conversion optimization | None | **Low fit** — intrusive popups conflict with premium brand feel; no lead capture backend | Conversion patterns may conflict with brand | MIT | **AVOID** |
| `signup-flow-cro` | Signup flow optimization | None | **No fit** — no accounts/signup | Direct conflict with requirements | MIT | **AVOID** |
| `astro-seo` | Astro SEO audit/implementation: metadata, JSON-LD, sitemap, OG, IndexNow, llms.txt | May route through `@jdevalk/astro-seo-graph`; reads astro config/content | **High fit** — Astro-specific, static-site relevant | External package dependency/license needs review before install; some features need deployment config | GNU GPL v3 | **USE** (guidance); pkg NEEDS REVIEW |
| `seo-audit` | SEO audit framework: technical/on-page/content/CWV | `seo_checker.py`, `seo_health_scorer.py` | Good — stack-agnostic audit | Python scripts optional; broad audit may suggest backend features | MIT | **USE** |
| `schema-markup` | JSON-LD/schema.org implementation & validation | `schema_validator.py` | Good for static Astro pages (Organization, BreadcrumbList, Product/Collection as non-offer where appropriate) | Must not mark up prices/offers/availability as purchasable; WhatsApp enquiry only | MIT | **USE** (with constraints) |
| `site-architecture` | URL structure, nav, internal linking, sitemap analysis | `sitemap_analyzer.py` | Good for static site planning | None major | MIT | **USE** |
| `programmatic-seo` | Scale SEO pages from templates/data | `url_pattern_generator.py` | Low fit initially — SÉLVANI is small premium brand site, not programmatic SEO farm | Risk of thin/duplicate content; overkill | MIT | **AVOID** |
| `accessibility` | WCAG 2.2 AA across Web/iOS/Android; POUR, semantic mapping, focus, contrast | None | Good general reference | Includes iOS/Android — ignore non-web parts | No license (origin ECC) | **USE** |
| `a11y-audit` | WCAG 2.2 A/AA audit pipeline: scan/fix/verify; reports; CI | `a11y_scanner.py`, `contrast_checker.py` | Good — framework-aware (React/Next/Vue/Angular/Svelte/HTML) | Scripts require Python; scanner findings need manual verification | No license declared | **USE** |
| `accessibility-engineering` | Audit/remediate with axe-core/pa11y; triage violations | `npx @axe-core/cli`, `pa11y`, bash script | Good for pre-ship audit | Requires running tools against served site (Phase 01+); no install now | No license declared | **OPTIONAL** (Phase 01+) |
| `frontend-a11y` | React/Next.js a11y patterns for forms/modals/tabs/keyboard | None | Good for React islands | React-focused examples | No license (community) | **USE** |
| `motion-foundations` | Motion tokens, springs, reduced-motion, SSR safety; targets `motion/react` | `motion/react` (Framer Motion lineage) | **Partial/conflicting** — principles (tokens, reduced motion, SSR, transform-only) are excellent; API is `motion/react`, not GSAP | **Conflict:** stack is GSAP+ScrollTrigger. Do not adopt motion/react as animation engine. Extract principles only. | No license declared | **OPTIONAL** (principles only) |
| `motion-patterns` | UI animation patterns for motion/react | `motion/react` | Same as above — principles useful, implementation targets wrong library | Direct API conflict with GSAP | No license declared | **OPTIONAL** (principles only) |
| `motion-advanced` | Advanced motion/react: drag, gestures, SVG, useAnimate | `motion/react` | Same — principles useful for micro-interactions; GSAP equivalent needed | API conflict with GSAP | No license declared | **OPTIONAL** (principles only) |
| `react-performance` | React/Next perf rules (Vercel best practices), waterfalls, bundle, RSC | None | Partial — useful for React islands/hydration; many rules Next.js/RSC-specific | Next.js/RSC-heavy; filter for Astro islands | No license (origin ECC, adapted from Vercel MIT) | **OPTIONAL** |
| `performance-optimization` | General perf workflow: measure/identify/fix/verify/guard; CWV targets | Lighthouse, DevTools, web-vitals | Good — stack-agnostic | None major | No license declared | **USE** |
| `brand-guidelines` | Build/apply brand guidelines: colors, typography, logo, imagery, tone; includes Anthropic identity example | None | Good for structuring SÉLVANI brand system; ignore Anthropic-specific identity | Generic; needs tailoring to premium fashion | MIT | **USE** |
| `brand-voice` | Build reusable voice profile from source material | May use `x-api` if live X access | Good for fashion brand storytelling consistency | Depends on source material availability; x-api optional | No license (origin ECC) | **OPTIONAL** |
| `brand-discovery` | Structured multi-session brand interview, produces 90_SYNTHESIS.md | Disk persistence/state.json | Useful if brand inputs incomplete; process-heavy | Not a dev skill; multi-session interview format | No license declared | **OPTIONAL** (if brand undefined) |
| `content-humanizer` | Remove AI-sounding patterns, inject brand voice | `.claude/product-marketing-context.md` optional | Good for premium brand copy | None | MIT | **USE** |
| `copywriting` | Conversion copy with headline scoring; page structure frameworks | `headline_scorer.py` | Good for page copy structure; must respect no-pricing/no-checkout/WhatsApp-only | Conversion patterns may assume lead-gen/pricing — constrain | MIT | **USE** (with constraints) |
| `content-strategy` | Searchable vs shareable content planning, topic clusters | None | Low-medium for initial static brand site; useful later for journal/blog | May push blog/content volume beyond initial scope | MIT | **OPTIONAL** (post-launch) |
| `react-patterns` | React 18/19 hooks, composition, RSC/client boundaries, forms, data fetching | None | Partial — hooks/composition useful; RSC/Next App Router parts not applicable | RSC/Server Actions/TanStack assumptions | No license (origin ECC) | **OPTIONAL** |
| `react-testing` | React testing patterns (not fully read in excerpt; triage showed React/Next focus) | Likely Vitest/Testing Library | Optional for islands; no test infra yet | Next.js assumptions possible | No license declared | **OPTIONAL** (Phase 01+) |
| `typescript-patterns` | TS patterns (triage: frontend_dev 6) | None | Good — TS strict patterns apply | Need to confirm no framework-specific assumptions | No license declared | **USE** |
| `vite-patterns` | Vite patterns (triage: frontend_dev 7; mismatch next/vue/svelte/nuxt signals) | Vite | Partial — Astro uses Vite internally; useful for build/debug understanding | Astro abstracts Vite config; don't over-configure | No license declared | **OPTIONAL** |
| `marketing-skills` | Marketing skill pack/meta-skill | None | Low — broad; many sub-patterns conflict with no-pricing/no-checkout | SaaS marketing assumptions | MIT | **AVOID** (too broad) |
| `marketing-ops` | Marketing operations | None | Low for static brand launch | Ops/tooling assumptions | MIT | **AVOID** |
| `analytics-tracking` | Analytics/tracking setup | Various analytics tools | Optional post-launch; must respect privacy/cookies | May introduce third-party scripts affecting perf/privacy | MIT | **OPTIONAL** (post-launch, privacy review) |
| `design-qa` | Design QA checklist/process | None | Good for pre-launch visual QA | None | MIT | **USE** |
| `modern-web-guidance` | Broad modern web guidance (triage: high scores but many mismatches angular/vue/svelte/rails) | None | **Mixed** — broad; risk of conflicting/outdated guidance | High mismatch signal; too generic | GNU GPL v3 | **AVOID** (too broad/conflicting) |
| `epic-design` | Broad design skill (triage: high multi-category) | None | Possibly useful but overlaps heavily with frontend-design-direction + design-system | Overlap/duplication; need full read before use | MIT | **NEEDS REVIEW** |
| `frontend-slides` | HTML slide/presentation creation | None | Not relevant to website build | Wrong output type | No license declared | **AVOID** |
| `make-interfaces-feel-better` | Micro-interaction/polish guidance | None | Good principles for premium feel | Overlap with motion/design skills | No license declared | **OPTIONAL** |
| `web-perimeter-owasp-2025-audit` | OWASP web perimeter audit | Security tooling | Low for static site; useful for deployment headers checklist | Overkill for static no-backend | No license declared | **OPTIONAL** (deploy checklist) |
| `security-basics` | Basic security guidance | None | Basic hygiene useful | Generic | No license declared | **OPTIONAL** |
| `security-scan` | Security scanning | Scanner tools | Low for static site | Tooling/install assumptions | No license declared | **AVOID** |
| `browser-testing-with-devtools` | Browser testing with DevTools/CDP | DevTools/MCP browser | Useful for QA in Phase 01+ | Requires running site/browser | No license declared | **OPTIONAL** (Phase 01+) |
| `e2e-testing` | E2E testing patterns | Playwright/Cypress etc. | Optional; static site may need light smoke tests only | Test infra overhead; install required later | No license declared | **OPTIONAL** (Phase 01+) |
| `testing-workflows` | Testing workflows | Various | Generic; overlaps | May push heavy test infra | No license declared | **NEEDS REVIEW** |
| `astro-seo` (deep-read) | Astro SEO audit/implementation | @jdevalk/astro-seo-graph package, astro.config | **High fit** | GPL v3 skill license; external package has its own license — verify before install | GNU GPL v3 | **USE** (guidance) |
| `astropy` | Astronomy Python library | Python/astropy | **No fit** — irrelevant | Name collision with "astro" | BSD-3-Clause | **AVOID** |
---

## 5. Conflicts & Risks Identified

### 5.1 Stack & architecture conflicts
- **Astro vs Next.js assumptions:** `senior-frontend`, `frontend-patterns`, `react-patterns`, `react-performance` assume Next.js/App Router/RSC/Server Actions. Astro uses islands + static rendering; advice must be filtered. **Mitigation:** Use React patterns only for island components; ignore Next.js routing/data-fetching guidance.
- **Animation library conflict:** `motion-foundations/patterns/advanced` target `motion/react` (Framer Motion). Project standard is **GSAP + ScrollTrigger**. Mixing both increases bundle size and creates two animation paradigms. **Mitigation:** Extract principles (tokens, reduced-motion, SSR safety, transform-only) from motion-* skills; implement with GSAP. Do not install `motion/react` unless a specific component genuinely needs it (then document).
- **Output-format conflicts:** `landing` (single-file HTML) and `landing-page-generator` (Next.js TSX) conflict with Astro multi-page/component architecture. Use as reference for copy/structure only, not as build output.
- **No dedicated Astro skill** in installed set (only `astro-seo`). Astro implementation guidance must come from official Astro docs + verified agent knowledge; do not trust generic "Astro" mentions from skills that actually target Next.js.

### 5.2 Conflicting design philosophies
- `frontend-design-direction` warns against generic AI aesthetic; `design-system` AI-slop detection aligns. Good synergy.
- `ui-design-system` is script-heavy (Python token generator) and may produce SCSS/CSS variables not aligned with Tailwind 4's CSS-first `@theme`. Adapt, don't adopt verbatim.
- `page-cro`/`popup-cro` push conversion tactics (popups, urgency) that conflict with premium brand feel and WhatsApp-only enquiry. Use sparingly and only after brand approval.

### 5.3 Conflicting coding standards
- `senior-frontend` scaffolds Next.js/Vite projects — **do not run**; would create wrong project structure.
- `vite-patterns` has mismatch signals (Vue/Svelte/Nuxt) — filter to Vite build/debug only.

### 5.4 Outdated / version-sensitive skills
- Skills referencing Next.js 14, React 18, Tailwind 3, or older tooling may be outdated. Verify against current versions at implementation (Astro 7.4.14, React 19.3.1, Tailwind 4.3.5, TS 7.0.2, GSAP 3.15.1).
- `astro-seo` references `@jdevalk/astro-seo-graph` — verify package version/license/need before install.

### 5.5 Skills requiring unavailable APIs / paid services
- `brand-voice` optionally uses `x-api` (live X access) — optional; not required.
- `design-system` Mode 1 uses "browser MCP" for competitor research — optional; not required.
- `astro-seo` may need deployment/host config and Search Console — post-deploy concern.
- `analytics-tracking` introduces third-party scripts — privacy/perf review required; optional post-launch.

### 5.6 Skills encouraging unnecessary dependencies
- `motion-*` would introduce `motion/react` (Framer Motion) — avoid unless justified.
- `accessibility-engineering` proposes axe-core/pa11y via npx — acceptable for audit runs without installing into project.
- `ui-design-system` Python scripts — run as utilities, not project dependencies.
- `senior-frontend` scaffolder — do not use to scaffold project.

### 5.7 Duplicate/overlapping instruction risk
- `accessibility` + `a11y-audit` + `frontend-a11y` + `accessibility-engineering` overlap. Use one primary (`a11y-audit` or `accessibility-engineering`) per phase to avoid conflicting remediation.
- `seo-audit` + `astro-seo` + `schema-markup` + `site-architecture` overlap. Use `astro-seo` for Astro-specific implementation, `seo-audit` for general audit framework.
- `design-system` + `ui-design-system` overlap. Prefer `design-system` (audit) for consistency; use `ui-design-system` only for token generation tasks.

### 5.8 Licensing concerns (from frontmatter only)
- **No license declared:** 601 of 1,046 skills (including many relevant ones: `brand-voice`, `brand-discovery`, `ui-design-system`, `frontend-design-direction`, `senior-frontend`, `frontend-patterns`, `frontend-ui-engineering`, `accessibility`, `frontend-a11y`, `motion-*`, `performance-optimization`, `typescript-patterns`, `vite-patterns`, `react-performance`, `a11y-audit`, `accessibility-engineering`, `react-patterns`, `react-testing`, `security-*`, `browser-testing-with-devtools`, `e2e-testing`, `testing-workflows`, `make-interfaces-feel-better`, `epic-design`, `modern-web-guidance`).
- **Ambiguous/long license text:** `idc`-style skills, `matplotlib`/`polars`/`sympy` URL licenses, "This skill is provided under the MIT License. IDC data..." (data licensing nuance).
- **Non-permissive / copyleft / NC:** GNU GPL v3 (`astro-seo`, `modern-web-guidance`), GPL-2.0, CC-BY-NC-SA, PolyForm-Noncommercial, Proprietary (API key required).
- **Recommendation:** Treat no-license skills as **not cleared for redistribution**; internal use for planning/guidance is generally acceptable but verify before copying skill content into deliverables or publishing. Do not claim commercial compatibility without evidence. `astro-seo` (GPL v3) guidance can be used for implementation but verify package licensing; prefer permissive alternatives where possible.

### 5.9 Skills excluded from recommendation (why)
- **Irrelevant domains (majority):** science/bio/ML/data (scikit-learn, scanpy, sympy, etc.), finance, healthcare/regulatory, game dev, GIS, DevOps/infra, mobile-native, cloud, security-heavy, etc. — not needed for a static fashion brand site.
- **Wrong stack:** Angular, Vue, Svelte, Flutter, React Native, Django, Rails, Laravel, WordPress, Drupal, .NET, Swift/Kotlin/Go/Rust primary skills.
- **Output-type mismatch:** `landing` (single HTML), `landing-page-generator` (Next.js TSX), `frontend-slides` (slides), `astropy` (astronomy).
- **Conversion-heavy marketing:** `marketing-skills`, `marketing-ops`, `form-cro`, `popup-cro`, `signup-flow-cro` — conflict with no-checkout/WhatsApp-only/premium positioning.
- **Broad/conflicting:** `modern-web-guidance`, `epic-design` (overlaps; needs review before use).
- **Thin-content SEO farming:** `programmatic-seo` — overkill for small premium brand site.
