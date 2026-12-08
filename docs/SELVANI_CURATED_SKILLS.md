# SÉLVANI — Curated Skill Toolkit (Phase 00.5)

**Goal:** Smallest effective skill combination for SÉLVANI (premium static fashion brand site: Astro + React + TS + Tailwind 4 + GSAP + Lucide; no backend/db/pricing/checkout; WhatsApp enquiries only). Avoid loading all 1,046 skills; activate only those needed per phase.

**Legend:** `USE` = activate when relevant. `OPTIONAL` = activate only if needed. `AVOID` = do not use for this project (conflict/irrelevant). `NEEDS REVIEW` = insufficient evidence; decide before use.

---

## 1. Core Skills (essential across most phases)

| Skill | Rec | Why / constraints |
|---|---|---|
| `frontend-design-direction` | USE | Premium UI direction, anti-generic AI aesthetic, evidence contract. Use before coding any UI. |
| `frontend-ui-engineering` | USE | Production-quality accessible responsive UI, component architecture, composition. |
| `frontend-a11y` | USE | React/TSX a11y patterns for islands (labels, ARIA, keyboard, focus). |
| `typescript-patterns` | USE | TS strict patterns for Astro/TS code. |
| `design-system` (ECC) | USE | Visual consistency audit, AI-slop detection, token extraction. Use audit/guidance mode only. |
| `performance-optimization` | USE | Measure-first perf workflow, CWV targets. |
| `copywriting` | USE | Page copy structure, headline scoring; constrain to no-pricing/no-checkout/WhatsApp. |

## 2. Design Skills (branding, art direction, UI/UX)

| Skill | Rec | Why / constraints |
|---|---|---|
| `brand-guidelines` | USE | Structure SÉLVANI brand system (colors, type, logo, imagery, tone). MIT. |
| `brand-voice` | OPTIONAL | Build reusable voice profile from real source material. No license declared — internal use only. |
| `brand-discovery` | OPTIONAL | Multi-session brand interview if client brand inputs are incomplete. No license declared. |
| `ui-design-system` | OPTIONAL | Token generation (Python script) — adapt output to Tailwind 4 CSS-first `@theme`. No license. |
| `design-qa` | USE | Pre-launch visual QA checklist. MIT. |
| `make-interfaces-feel-better` | OPTIONAL | Micro-interaction/polish principles. No license. |
| `content-humanizer` | USE | Remove AI-sounding copy, inject brand voice. MIT. |
| `epic-design` | NEEDS REVIEW | Broad design skill; overlaps with frontend-design-direction + design-system. Read fully before use. MIT. |

## 3. Development Skills (Astro, React, TS, Tailwind)

| Skill | Rec | Why / constraints |
|---|---|---|
| `react-patterns` | OPTIONAL | React 18/19 hooks/composition for islands; ignore RSC/Server Actions (Next.js). Origin ECC, no license. |
| `react-performance` | OPTIONAL | Island hydration/bundle guidance; filter Next.js/RSC. Origin ECC. |
| `react-testing` | OPTIONAL | Testing patterns for islands; only when test infra added (Phase 01+). No license. |
| `vite-patterns` | OPTIONAL | Vite build/debug understanding; Astro uses Vite internally. Filter Vue/Svelte/Nuxt. No license. |
| `senior-frontend` | OPTIONAL | Patterns/bundle analysis useful; **do not run scaffolder** (Next.js/Vite). No license. |
| `frontend-patterns` | OPTIONAL | React patterns; filter Next.js specifics. Origin ECC. |
| *(Astro core)* | N/A | No dedicated Astro skill in installed set. Use official Astro docs + verified agent knowledge. `astro-seo` covers Astro SEO only. |

## 4. Animation Skills (GSAP & interactions)

| Skill | Rec | Why / constraints |
|---|---|---|
| *(GSAP-specific)* | N/A | No GSAP skill in installed set. Use official GSAP/ScrollTrigger docs + @gsap/react. |
| `motion-foundations` | OPTIONAL (principles only) | Excellent principles (tokens, reduced-motion, SSR safety, transform-only) but targets `motion/react` (Framer Motion), not GSAP. Extract principles; do not install motion/react unless justified. |
| `motion-patterns` | OPTIONAL (principles only) | Same as above; UI animation patterns in motion/react. Principles transfer; API conflicts. |
| `motion-advanced` | OPTIONAL (principles only) | Advanced motion/react patterns; principles for micro-interactions. API conflicts with GSAP. |

## 5. Quality Skills (SEO, accessibility, performance, testing)

| Skill | Rec | Why / constraints |
|---|---|---|
| `astro-seo` | USE (guidance) | Astro-specific SEO: metadata, JSON-LD, sitemap, OG, IndexNow, llms.txt. External pkg `@jdevalk/astro-seo-graph` — verify version/license before install. **GNU GPL v3 skill license.** |
| `seo-audit` | USE | General SEO audit framework (technical/on-page/content/CWV). MIT. |
| `schema-markup` | USE | JSON-LD implementation/validation. Must not mark up prices/offers as purchasable (no pricing/checkout). MIT. |
| `site-architecture` | USE | URL structure, nav, internal linking, sitemap analysis. MIT. |
| `a11y-audit` | USE | WCAG 2.2 A/AA audit pipeline (scan/fix/verify). No license declared. |
| `accessibility` | USE | WCAG 2.2 AA reference (POUR, semantic, focus, contrast). Origin ECC. |
| `accessibility-engineering` | OPTIONAL | axe-core/pa11y audit runs (Phase 01+). No license. |
| `frontend-a11y` | USE | React island a11y patterns. Community, no license. |
| `performance-optimization` | USE | Perf workflow + CWV targets. No license. |
| `design-qa` | USE | Pre-launch visual QA. MIT. |
| `browser-testing-with-devtools` | OPTIONAL | Browser/DevTools QA (Phase 01+). No license. |
| `e2e-testing` | OPTIONAL | Light smoke tests only; avoid heavy infra. No license. |
| `web-perimeter-owasp-2025-audit` | OPTIONAL | Deployment headers/security checklist for static site. No license. |
| `security-basics` | OPTIONAL | Basic hygiene. No license. |

## 6. Content Skills (brand storytelling & marketing)

| Skill | Rec | Why / constraints |
|---|---|---|
| `copywriting` | USE | Page copy structure + headline scoring. MIT. Constrain to WhatsApp-only/no pricing. |
| `content-humanizer` | USE | Brand-voice copy refinement. MIT. |
| `content-strategy` | OPTIONAL | Post-launch content planning (searchable vs shareable). MIT. |
| `brand-voice` | OPTIONAL | Reusable voice profile from source material. Origin ECC. |
| `brand-discovery` | OPTIONAL | Multi-session brand interview if inputs missing. No license. |
| `page-cro` | OPTIONAL | CTA hierarchy only; avoid lead-gen/pricing patterns. MIT. |

## 7. Explicitly AVOID (for SÉLVANI)

- `landing`, `landing-page-generator` — output format conflicts with Astro (single HTML / Next.js TSX).
- `form-cro`, `popup-cro`, `signup-flow-cro` — no forms/accounts/lead capture (WhatsApp only).
- `marketing-skills`, `marketing-ops` — too broad; SaaS marketing assumptions.
- `programmatic-seo` — thin-content SEO farming; overkill for premium brand site.
- `modern-web-guidance` — broad/conflicting; GPL v3.
- `frontend-slides` — wrong output type.
- `astropy` — astronomy library (name collision).
- `security-scan`, `security-basics` only as optional hygiene.
- All wrong-stack skills (Angular, Vue, Svelte, Flutter, React Native, Django, Rails, Laravel, WordPress, Drupal, .NET, Swift/Kotlin/Go/Rust primary).
- All irrelevant domains (science/bio/ML, finance, healthcare, game dev, GIS, cloud, mobile-native, DevOps-heavy).

## 8. Licensing Summary (curated set)

- MIT: `brand-guidelines`, `copywriting`, `content-humanizer`, `content-strategy`, `seo-audit`, `schema-markup`, `site-architecture`, `design-qa`, `page-cro`, `marketing-skills`, `marketing-ops`, `analytics-tracking`, `landing` (MIT).
- GNU GPL v3: `astro-seo`, `modern-web-guidance` (avoided).
- No license declared: most of the rest (`frontend-design-direction`, `frontend-ui-engineering`, `frontend-a11y`, `typescript-patterns`, `vite-patterns`, `senior-frontend`, `frontend-patterns`, `react-patterns`, `react-performance`, `react-testing`, `ui-design-system`, `brand-voice`, `brand-discovery`, `motion-*`, `performance-optimization`, `accessibility`, `a11y-audit`, `accessibility-engineering`, `browser-testing-with-devtools`, `e2e-testing`, `testing-workflows`, `make-interfaces-feel-better`, `web-perimeter-owasp-2025-audit`, `security-basics`, `security-scan`, `epic-design`).
- **Policy:** No-license skills are not cleared for redistribution; internal guidance use is acceptable. Do not copy skill text into shipped deliverables or claim commercial compatibility without evidence.

## 9. Curated Toolkit Size

- **Core USE (always consider):** 7
- **Design USE:** 4 + 4 OPTIONAL + 1 NEEDS REVIEW
- **Development:** 1 USE + 5 OPTIONAL
- **Animation:** 0 dedicated + 3 OPTIONAL (principles only)
- **Quality USE:** 9 + 5 OPTIONAL
- **Content USE:** 3 + 3 OPTIONAL
- **Total USE:** ~18 (targeted, not all 1,046)

This is the smallest effective combination for SÉLVANI's phases; expand only with justification.
EOF
echo "written"