# SÉLVANI — Portfolio Case Study

**Client/owner:** Coretix Solutions (internal concept project)  
**Type:** Fictional concept brand and portfolio demonstration  
**Status:** Production-ready static site (not deployed)  
**Stack:** Astro 7.4 · React 19 · TypeScript 7 · Tailwind CSS 4 · GSAP 3

---

## 1. Project overview

SÉLVANI is a premium contemporary fashion brand website built as a fictional concept project to demonstrate Coretix Solutions' capability in high-end, performance-focused static web design. The site presents a quiet, editorial fashion label with no e-commerce: product enquiries are handled exclusively via WhatsApp. No prices, cart, checkout, or accounts exist anywhere.

## 2. Brand concept and positioning

- **Direction:** "Warm restraint" — fewer pieces, clearer form.
- **Tagline:** "Quiet by design."
- **Aesthetic:** Editorial, gallery-like, calm; generous whitespace; restrained motion.
- **Palette:** Ink, Paper, Stone, Champagne (darkened to `#7a6233` for accessible contrast).
- **Typography:** Cormorant Garamond (display) + Inter (body), both OFL.
- **Imagery:** Original AI-generated editorial photography (atelier, campaign, product detail, hero).

## 3. Design direction and visual identity

- Tailwind CSS 4 CSS-first `@theme` tokens derived from a documented design system.
- Focus rings use an accessible champagne-deep color; skip link + landmarks.
- Reduced-motion support across CSS and GSAP.
- Responsive at 375 / 768 / 1440 px; mobile menu with focus trap.

## 4. Website features and implemented pages

- **Home:** hero, brand intro, collections grid, campaign, philosophy, enquiry.
- **Collections index + 3 collection pages:** tailoring, knitwear, outerwear.
- **9 product detail pages** with gallery, material/construction/care/fit, size & colour selection, live enquiry message preview.
- **WhatsApp enquiry:** pre-filled message with selected options; disabled placeholder state while number is pending.
- **SEO endpoints:** `sitemap.xml`, `robots.txt`.
- **Breadcrumbs** on interior pages.

## 5. Technology stack

Astro 7.4 (static output) · @astrojs/react 7.1.9 · React 19.3 · TypeScript 7.0 (strict) · Tailwind CSS 4.3 · GSAP 3.15 + ScrollTrigger + @gsap/react · @lucide/astro · Prettier 3.10.

## 6. Architecture and implementation highlights

- Static generation: 15 pages (incl. branded 404) + sitemap + robots, zero runtime backend.
- React island (`ProductEnquiry`) hydrated with `client:visible` only where interactivity is needed.
- GSAP animations scoped to homepage; reduced-motion gated.
- WebP responsive images with srcset/sizes, dimensions, fetchpriority.
- Google Fonts with `display=swap` + preconnect.
- Path aliases (`@/*`, `@data/*`, etc.) for clean imports.

## 7. Responsive and accessibility work

- Viewports tested: 375, 768, 1440 px (screenshots + Playwright desktop/mobile projects).
- Contrast fixes applied across 12+ files; champagne accent darkened for AA.
- Skip link, `<main>`, nav landmarks, heading hierarchy.
- Axe-core (automated): 0 serious/critical on representative routes × 2 viewports.
- Keyboard navigation + focus behavior tested via Playwright; reduced-motion verified.
- Explicit non-claim: automated tools ≠ full WCAG 2.2 AA conformance.

## 8. Performance and SEO work

- Home title, canonical, OG image, JSON-LD (WebSite + Organization).
- JSON-LD validity verified by parse.
- sitemap.xml + robots.txt generated and verified.
- Internal links: 0 broken (automated check).
- Image/font/JS budgets respected (no Lighthouse score invented; tool not installed).

## 9. Original assets and creative direction

- 18 original AI-generated editorial images (WebP-optimized at build).
- All copy written for the concept; no real client data or testimonials.

## 10. Verified project achievements

- `npm run build`: PASS (15 pages + sitemap + robots).
- `npx tsc --noEmit`: PASS (strict mode).
- `npm run format:check`: PASS.
- Playwright E2E: 45 passed / 1 skipped (desktop + mobile).
- Axe-core: 0 serious/critical on 4 routes × 2 viewports.
- `npm audit`: 0 vulnerabilities.
- Internal links: 0 broken.

## 11. Current limitations and launch dependencies

- Domain placeholder (`selvani.example`); real domain pending.
- WhatsApp number pending client configuration.
- Newsletter section deferred (email provider pending).
- Production HTTP headers are host/CDN responsibility (not configured in-repo).
- Lighthouse/Core Web Vitals not measured (tool not installed).
- Git repository has no commits (approval pending).
- Full screen-reader (AT) pass not performed.

## 12. Portfolio presentation (concise)

> **SÉLVANI** — a premium, static fashion brand website demonstrating Coretix Solutions' ability to deliver editorial-grade, accessible, performant web experiences without a backend. Built with Astro, React, and Tailwind CSS 4, featuring GSAP motion, WhatsApp-only enquiries, and automated Playwright/axe-core quality gates. Fictional concept brand; production-ready, not deployed.
EOF
echo done