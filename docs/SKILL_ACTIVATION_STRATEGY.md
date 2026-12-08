# SÉLVANI — Skill Activation Strategy (Phase 00.5)

**Purpose:** Prevent indiscriminate activation of all 1,046 skills. Activate only the skills needed for the current phase/task, in the right order, with conflict avoidance.

## 1. Activation Rules (global)

1. **Default: activate no skills.** Skills are opt-in per task.
2. **Activate by phase** using the matrix below; do not load the whole curated toolkit at once.
3. **One primary per concern:** when skills overlap (a11y, SEO, design), pick one primary and note the others as reference.
4. **Read SKILL.md first** before relying on a skill; respect its license and declared dependencies.
5. **Do not run skill scripts** that install dependencies or modify the project without approval (Phase 00.5 restriction carries forward).
6. **Filter framework assumptions:** many skills assume Next.js/RSC/Vue/Angular. Apply only the parts valid for Astro + React islands + Tailwind 4 + GSAP.
7. **Never mix animation libraries** without an explicit architecture decision (GSAP primary; motion/react only if justified).
8. **Respect product rules:** no pricing/checkout/accounts; WhatsApp-only enquiries; no backend/db.

## 2. Phase-Based Activation Matrix

### Phase 00 (Environment & Planning) — COMPLETE
- Active: (none needed; audit skills used for this audit)
- Used: `design-system` (audit mode), `brand-guidelines`, `copywriting` (reference), `a11y-audit` (reference)
- Status: Done; no further activation.

### Phase 01 (Project Scaffolding: Astro + React + TS + Tailwind 4 + GSAP + Lucide)
- Activate: `frontend-design-direction`, `frontend-ui-engineering`, `typescript-patterns`, `design-system` (audit mode), `ui-design-system` (token gen, adapt to Tailwind 4), `brand-guidelines`, `performance-optimization`.
- Reference only: `senior-frontend` (patterns only, no scaffolder), `vite-patterns` (build/debug), `react-patterns` (islands).
- Avoid: `landing`, `landing-page-generator`, `senior-frontend` scaffolder, motion/* (no animation yet).

### Phase 02 (Design System & Brand Identity)
- Activate: `brand-guidelines`, `brand-voice` (if source material exists), `brand-discovery` (if inputs missing), `ui-design-system`, `design-system`, `frontend-design-direction`, `content-humanizer`.
- Optional: `make-interfaces-feel-better`.
- Avoid: `epic-design` until reviewed.

### Phase 03 (Core Pages & Components)
- Activate: `frontend-ui-engineering`, `frontend-a11y`, `frontend-patterns` (filtered), `react-patterns` (islands), `copywriting`, `content-humanizer`, `design-qa`.
- A11y primary: `a11y-audit` OR `accessibility-engineering` (pick one).
- SEO primary: `astro-seo` + `schema-markup` + `site-architecture`.
- Motion: `motion-foundations` (principles only) + GSAP docs (no motion/react install).
- Avoid: CRO skills except `page-cro` (CTA hierarchy only).

### Phase 04 (Motion & Interactions)
- Activate: `motion-foundations` (principles), `motion-patterns` (principles), `motion-advanced` (principles), `react-performance` (hydration/perf), `design-qa`.
- Implement with GSAP + ScrollTrigger + @gsap/react per official docs.
- Avoid: installing `motion/react` unless justified.

### Phase 05 (Content, SEO & Accessibility Hardening)
- Activate: `seo-audit`, `astro-seo`, `schema-markup`, `site-architecture`, `a11y-audit` (or `accessibility-engineering`), `accessibility`, `content-strategy` (optional), `copywriting`, `content-humanizer`.
- Optional: `analytics-tracking` (privacy review), `programmatic-seo` (only if justified).
- Avoid: `page-cro`/`popup-cro` unless brand-approved.

### Phase 06 (Performance, Testing & Launch QA)
- Activate: `performance-optimization`, `react-performance`, `design-qa`, `browser-testing-with-devtools`, `e2e-testing` (light smoke), `web-perimeter-owasp-2025-audit` (headers checklist), `security-basics`.
- A11y: `accessibility-engineering` (axe/pa11y runs against served site).
- Avoid: heavy test infra unless justified.

### Post-Launch (ongoing)
- Activate as needed: `content-strategy`, `analytics-tracking` (privacy review), `brand-voice`, `seo-audit` (periodic).

## 3. Conflict Avoidance Checklist

Before activating multiple skills in the same task, verify:
- [ ] No two skills give contradictory framework guidance (e.g., Next.js vs Astro).
- [ ] No two skills push different animation libraries (GSAP vs motion/react).
- [ ] No marketing skill introduces pricing/checkout/accounts (product rules).
- [ ] A11y skills: pick one primary remediation skill per phase.
- [ ] SEO skills: `astro-seo` for implementation, `seo-audit` for audit framework.
- [ ] Design skills: `design-system` for audit/consistency, `ui-design-system` for token gen only.

## 4. Licensing Gate

Before copying any skill's text into a deliverable or redistributing:
- Verify the skill's license from frontmatter.
- If no license declared → treat as not cleared; internal guidance use only.
- If GPL/CC-BY-NC/PolyForm/Proprietary → review before use in shipped output.
- Prefer MIT/Apache/BSD-licensed skills for content that will be published.

## 5. Activation Anti-Patterns (do not do)

- Do not "load all curated skills" at the start of a task.
- Do not activate skills "just in case" — each adds context and potential conflicts.
- Do not run skill scaffolders that generate project structure (wrong stack).
- Do not install packages recommended by skills without separate approval.
- Do not treat skill descriptions as verified facts — read SKILL.md and verify against official docs.

## 6. Unresolved Questions

1. Client brand inputs (logo, palette, tone, imagery) — unknown; `brand-discovery` may be needed if absent.
2. Whether `@jdevalk/astro-seo-graph` should be adopted — verify license/version/need in Phase 05.
3. Whether `motion/react` is ever justified alongside GSAP — decide per component in Phase 04.
4. Test infrastructure choice (Vitest/Playwright) — decide in Phase 06 based on Astro ecosystem.
5. Analytics/privacy approach — decide post-launch with privacy review.
EOF
echo "written"