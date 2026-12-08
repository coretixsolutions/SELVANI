# SÉLVANI — Client Launch Inputs (Phase 09)

**Purpose:** This document lists every real value required from the client before the SÉLVANI static site can be launched. No fabricated values are included. Placeholders marked `PENDING` must be provided by the client.

## 1. Production Domain & Origin

| Item | Required Value | Configured In | Mandatory? | How to Verify |
|---|---|---|---|---|
| `PUBLIC_SITE_URL` | Full origin with scheme (e.g. `https://www.example.com`) | `astro.config.mjs` — `process.env.PUBLIC_SITE_URL || undefined`; used by `BaseLayout.astro`, `sitemap.xml.ts`, `robots.txt.ts`, JSON-LD in all page components | **Yes** — without a real origin, all canonical/OG/sitemap/robots/JSON-LD URLs default to `https://selvani.example` | Set the env var, rebuild, and verify `dist/` URLs all use the production origin (grep for `selvani.example` should return 0 results) |

## 2. WhatsApp Business Number

| Item | Required Value | Configured In | Mandatory? | How to Verify |
|---|---|---|---|---|
| `PUBLIC_WHATSAPP_NUMBER` | Digits only, country code + subscriber number (e.g. `447700900000`), 8–15 digits | `src/lib/whatsapp.ts` — `getWhatsAppNumber()` reads `import.meta.env.PUBLIC_WHATSAPP_NUMBER`; UI components (`ProductEnquiry.tsx`, `Header.astro`) render active link or disabled placeholder based on this value | **Yes** — without a configured number, all WhatsApp enquiry CTA elements render as clearly disabled placeholders with explanatory text | Set the env var, rebuild, and verify: (a) WhatsApp button becomes active/clickable, (b) clicking opens `https://wa.me/<number>?text=<encoded>`, (c) product/collection/size/colour message is pre-filled correctly |

## 3. Official Social Media URLs

| Item | Required Value | Configured In | Mandatory? | How to Verify |
|---|---|---|---|---|
| Instagram profile URL | Full profile URL (e.g. `https://www.instagram.com/selvani/`) | `src/components/Footer.astro` — footer "Elsewhere" section currently renders as `span` with `aria-disabled="true"` and `title="Social link placeholder"` | **Yes** — footer placeholders must be replaced with real, verified links only when provided | Replace the three placeholder `<span>` elements in `Footer.astro` with `<a>` elements containing real URLs; verify no `aria-disabled` or placeholder text remains |
| Pinterest profile URL | Full profile URL (e.g. `https://www.pinterest.com/selvani/`) | Same as Instagram | **Yes** | Same as Instagram |
| Journal / publication URL | Full URL (e.g. `https://selvani.example/journal` or external) | Same as Instagram | **Yes** | Same as Instagram |

## 4. Email Provider (for deferred newsletter section)

| Item | Required Value | Configured In | Mandatory? | How to Verify |
|---|---|---|---|---|
| Email provider selection | Provider name (e.g. Mailchimp, ConvertKit, SendGrid) and signup form integration | Newsletter section is **deferred** — not implemented in the current codebase; `docs/PRODUCTION_CONFIGURATION.md §10` documents this as pending | **No** — out of scope for launch; newsletter feature will be added in a future phase | N/A — the site has no newsletter component; decision records in `docs/DEVELOPMENT_LOG.md` |

## 5. Hosting Provider

| Item | Required Value | Configured In | Mandatory? | How to Verify |
|---|---|---|---|---|
| Hosting provider | One of: Cloudflare Pages (recommended), Vercel, or Netlify | Deployment target; each has its own `_headers`/`_redirects` or `vercel.json` / middleware config for security headers | **Yes** — site must be deployed to a hosting provider for production access | Select per `docs/DEPLOYMENT_PLAN.md §4` (recommendation: Cloudflare Pages); configure build command `npm run build` → `dist`; set Node version `>=22.23.4` |

## 6. Git Repository

| Item | Required Value | Configured In | Mandatory? | How to Verify |
|---|---|---|---|---|
| Initial commit + push | Repository on Git provider (GitHub/GitLab/Bitbucket) with committed source and `.env` gitignored | Repo initialized on `master` with **no commits**; all files untracked (per AGENTS.md, no commit/push/reset/clean without approval) | **Yes** — hosting providers require a Git remote for continuous deployment | Create initial commit staging only intended files (verify `.env` is not staged); push to chosen Git provider; connect host to repository's default branch |

## Summary: Client-Provided Values Required for Launch

| Value | Status |
|---|---|
| Production domain (`PUBLIC_SITE_URL`) | **PENDING** — configure and rebuild |
| WhatsApp business number (`PUBLIC_WHATSAPP_NUMBER`) | **PENDING** — configure and rebuild |
| Instagram URL | **PENDING** — replace footer placeholders |
| Pinterest URL | **PENDING** — replace footer placeholders |
| Journal/publication URL | **PENDING** — replace footer placeholders |
| Hosting provider selection | **PENDING** — connect Git repo and deploy |
| Git initial commit + push | **PENDING** — obtain approval and commit |

**No values are fabricated.** All placeholder states are by design until client-provided values are available.