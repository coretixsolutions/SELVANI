# SÉLVANI — Customer Experience Audit

**Date:** 2026-12-03
**Scope:** Customer-experience stress test, collection expansion, full project quality audit.
**Roles applied:** Difficult customer, strict senior QA engineer, senior frontend engineer.

## 1. Customer-perspective findings

- **Brand clarity:** Homepage hero communicates "Quiet by design." with material-focused copy. Brand intro and philosophy reinforce restraint. Trust signals present (no prices, no checkout, enquiry-only). Portfolio-demo footer disclaimer is honest.
- **Product discovery:** Collections are small and coherent. Product cards show name, collection, tagline, image. Product detail pages include description, material, construction, fit, care, sizes, colours, and a live enquiry message preview.
- **Enquiry flow:** Product page lets customers select size/colour and preview the WhatsApp message before sending. When configured, the button opens WhatsApp with a prefilled, URL-encoded message. When unconfigured, a clearly disabled placeholder plus an explanatory note is shown.
- **Dead ends / placeholders:** Footer social links (Instagram, Pinterest, Journal) are non-interactive placeholders by design (client-provided URLs pending). Newsletter section is deferred (email provider pending). These are documented, not broken.
- **Mobile:** Navigation via hamburger menu with focus trap; responsive grids collapse cleanly; no horizontal overflow detected at 375–1440px.

## 2. Complete route and interaction audit

Routes verified (21 pages): `/`, `/collections`, `/collections/{tailoring,knitwear,outerwear,essentials,evening}`, `/products/*` (13), `/404`, `/sitemap.xml`, `/robots.txt`.

- All internal links resolve (internal-links.spec.ts PASS).
- Unknown product/collection routes do not crash (missing-routes.spec.ts PASS).
- Custom 404 page renders brand styling.

## 3. Defect severity and reproduction steps

### P0 — Critical
None identified.

### P1 — High
None identified after fixes. (WhatsApp enquiry works when configured; documented as pending client configuration.)

### P2 — Medium
- **P2-1:** ProductEnquiry radio buttons (size/colour) lacked arrow-key navigation (WAI-ARIA radio pattern). **Fixed:** added ArrowRight/ArrowDown/ArrowLeft/ArrowUp handling.
- **P2-2:** Header pending-enquiry span lacked `role="link" aria-disabled="true"` (inconsistent with EnquireCta). **Fixed.**

### P3 — Low
- **P3-1:** Unused `collectionSchemas` variable in collections/index.astro (dead code). **Fixed:** removed.
- **P3-2:** Footer social links are non-interactive spans (by design, pending client URLs). Documented.

## 4. Root cause of the WhatsApp issue

Investigation (configured test number 447700900000, then removed):

- `whatsAppHref()` / `buildWhatsAppHref()` correctly normalise the number, build `https://wa.me/<digits>?text=<encoded>`, and return null when unconfigured.
- Anchors render with `target="_blank" rel="noopener noreferrer"`.
- Clicking opens WhatsApp (redirects to api.whatsapp.com/send) on desktop and mobile; product message includes product name, collection, selected size/colour.
- **Root cause of reported "not clicking":** when `PUBLIC_WHATSAPP_NUMBER` is unset (current committed state), the UI renders a disabled `<span role="link" aria-disabled="true">` placeholder — by design, because no real number exists. There is no JS/overlay/click-handler defect. The experience is intentionally gated on client configuration.

No superficial workaround applied; the gating is the correct behaviour per product rules.

## 5. Fixes implemented

- collections.ts: added Essentials and Evening collection entries.
- products.ts: added 4 products (the-relaxed-tee, the-day-trouser, the-silk-blend-shirt, the-fluid-trouser).
- Collections.astro: data-driven rendering for all 5 collections; heading "Five studies".
- collections/index.astro: heading "Five studies"; updated description/JSON-LD; removed unused variable.
- Header.astro: pending enquiry span gained `role="link" aria-disabled="true"`.
- ProductEnquiry.tsx: arrow-key navigation for radio groups.
- tests/e2e/whatsapp.spec.ts: 8 regression tests.
- tests/e2e/collections-expansion.spec.ts: 5 regression tests.

## 6. New collections and product mappings

| Collection | Index | Products |
|---|---|---|
| Tailoring | 01 | The Unlined Blazer, The Column Shirt, The Wide Trouser |
| Knitwear | 02 | The Ribbed Crew, The Merino Cardigan, The Roll Neck |
| Outerwear | 03 | The Long Coat, The Car Coat, The Wool Overcoat |
| Essentials | 04 | The Relaxed Tee, The Day Trouser |
| Evening | 05 | The Silk-Blend Shirt, The Fluid Trouser |

## 7. Responsive and accessibility findings

- No horizontal overflow at 375/390/768/1024/1440/1920px on 6 routes.
- Axe-core: 0 serious/critical on all new routes (essentials, evening, 4 products) plus existing routes.
- Keyboard: skip link, focus outlines (champagne-deep #7a6233), mobile menu focus trap, radio arrow navigation.
- Reduced-motion: content visible; GSAP gated.

Automated findings reported separately from manual (no full AT pass claimed).

## 8. Test commands and exact results

| Command | Result |
|---|---|
| `npm run build` | PASS — 21 pages + sitemap + robots, exit 0 |
| `npx tsc --noEmit` | PASS — exit 0 |
| `npm run format:check` | PASS — all matched files |
| `npm audit --audit-level=moderate` | PASS — 0 vulnerabilities |
| `npx playwright test` | PASS — 68 passed, 2 skipped (32.7s) |
| Axe-core (new routes) | 0 serious/critical |
| Overflow check (6 routes × 6 widths) | 0 failures |

WhatsApp tests run against a build configured with `PUBLIC_WHATSAPP_NUMBER=447700900000` (temp, removed). Verified: href contains correct number, product/collection message encoded, target="_blank", rel noopener/noreferrer, click opens WhatsApp destination, size/colour selection reflected in message.

Disabled state verified against unconfigured build: aria-disabled spans render with explanatory note.

## 9. Outstanding limitations and blockers

- WhatsApp number pending client configuration (`PUBLIC_WHATSAPP_NUMBER` unset in committed env). No number fabricated.
- Social URLs (Instagram, Pinterest, Journal) pending client.
- Newsletter section deferred (email provider pending).
- Production domain pending (`PUBLIC_SITE_URL`).
- Hosting provider pending.
- Full screen-reader (AT) pass not performed (not claimed).
- Git: no commits; all files untracked (per AGENTS.md, not changed).

## 10. Final release-readiness assessment

The website is not launch-ready for real customers until the client provides: WhatsApp business number, production domain, social URLs, and (optional) email provider. Functionally, the site is solid: 21 pages build cleanly, 68 E2E tests pass, 0 axe serious/critical, no overflow, no console errors. The WhatsApp enquiry flow works correctly when configured and degrades to a clear disabled placeholder otherwise.

**Next recommended action:** Client to provide WhatsApp number, domain, and social URLs; then configure environment and deploy per docs/DEPLOYMENT_PLAN.md.
