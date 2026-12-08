# SÉLVANI — Agent Instructions (AGENTS.md)

This file governs all AI agents working on the SÉLVANI project. Read it before making any change.

## 1. Project Identity

- **Project:** SÉLVANI — premium static fashion brand website.
- **Client:** Coretix Solutions.
- **Phase:** Phase 00 complete (environment + planning). Phase 01+ requires explicit approval.
- **Site type:** Static only. No backend, no database, no auth, no admin.

## 2. Hard Product Rules (never violate)

- No displayed prices anywhere on the site.
- No payment gateway, no checkout, no cart, no order flow.
- No backend services, APIs, or databases.
- Product enquiries are via **WhatsApp only**.
- WhatsApp number is **pending configuration** — never fabricate or hardcode a number; use a clearly-marked placeholder/TODO until configured.
- Do not invent brand content, product data, or contact details.

## 3. Technology Stack (recommended; verify versions before install)

- Astro 7.4.x (static output)
- React 19.x (islands where interactivity needed)
- TypeScript 7.x (verify Astro compatibility at install)
- Tailwind CSS 4.x (via @tailwindcss/vite)
- GSAP 3.x + ScrollTrigger (via @gsap/react useGSAP where React)
- Lucide Icons (via @lucide/astro / lucide-react as appropriate)
- No runtime backend. Static hosting only.

Versions must be re-verified against npm before installation in the phase that performs installs. Do not install in Phase 00.

## 4. Development Workflow

1. Work only within `D:\Coretix Projects\SELVANI`.
2. Never overwrite existing files; use exact-match edits (`str_replace`) or create new files.
3. Keep changes minimal and scoped to the request.
4. Maintain audit trail in `docs/DEVELOPMENT_LOG.md` for non-trivial actions.
5. Run the smallest relevant verification after edits; do not claim tests passed if not run.
6. Ask before destructive/overwrite operations.
7. Stop at phase gates; do not proceed to next phase without approval.

## 5. Skill Discovery & Usage

- Project-local skills live in `.agents/skills/` (migrated in Phase 00 from `D:\insignia Tally invoice App\.agents\skills\`).
- Inventory: `docs/SKILLS_INVENTORY.md`. Manifest: `docs/SKILLS_MIGRATION_MANIFEST.json`.
- Before using a skill, read its `SKILL.md` and respect its license. Many skills are MIT; some are GPL/CC/PolyForm/proprietary — review redistribution rights before copying or redistributing skill content.
- Do not copy skills from VS Code extension-bundled or system-built-in locations without license review.
- `.claude/skills` in the original source is a symlink farm to `.agents/skills`; do not treat as a separate source.
- Community skills may be installed via `npx skills add` only with explicit user approval.

## 6. Quality Standards

- TypeScript strict mode where applicable.
- Accessible markup (WCAG 2.2 AA target) — use `a11y-audit` skill when relevant.
- Performance: ship minimal JS; prefer static rendering; hydrate only interactive islands.
- No secrets or credentials in repo; use environment variables only when a backend/secret is genuinely required (none expected for static site).
- Keep commits small and descriptive when git is initialized.

## 7. Phase-Gate Policy

- Phase 00 (this phase): environment, agents, skills, architecture recommendation, docs. **No app code, no installs, no pages/components/mockups.**
- Each subsequent phase requires explicit approval of the prior phase's deliverable.
- Mark deliverable items PASS / FAIL / PENDING; resolve or accept PENDING before proceeding.

## 8. File & Directory Conventions (proposed, Phase 01+)

```
SELVANI/
├── AGENTS.md
├── docs/
├── .agents/skills/
├── src/
│   ├── pages/
│   ├── components/
│   ├── layouts/
│   ├── styles/
│   └── content/
├── public/
├── astro.config.mjs
├── tailwind config (CSS-based in v4)
└── tsconfig.json
```

Directory creation and code generation are deferred to Phase 01.

## 9. Reporting

- Report verification actually performed; do not claim unrun checks passed.
- Report failures and skipped items honestly.
- Do not expose credentials or secrets.
