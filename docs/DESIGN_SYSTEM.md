# SÉLVANI — Design System

**Status:** Phase 01 deliverable. Implementable with Astro + React + TypeScript + Tailwind CSS 4 + GSAP + Lucide. Uses Tailwind 4 CSS-first `@theme` conventions. No code files created; tokens documented for implementation.

---

## 1. Design Principles

1. **Restraint first** — every element earns its place; remove before adding.
2. **Editorial rhythm** — large imagery, generous whitespace, measured pacing.
3. **Material honesty** — surfaces, borders, and shadows are subtle and purposeful.
4. **Clarity over cleverness** — predictable interactions; no hidden affordances.
5. **Accessibility by default** — contrast, focus, keyboard, reduced motion.
6. **Performance-conscious** — minimal dependencies, optimized images, no bloat.
7. **Consistency** — one token per decision; no ad-hoc values.

---

## 2. Colour Tokens (Tailwind 4 `@theme`)

Define in `src/styles/global.css` (future phase) via `@theme`:

```css
@theme {
  --color-ink: #1A1A1A;
  --color-paper: #F5F1EA;
  --color-charcoal: #2B2B2B;
  --color-stone: #E8E2D8;
  --color-taupe: #B8AFA3;
  --color-warm-grey: #8A847A;
  --color-champagne: #C9A96E;
  --color-champagne-deep: #A8874A;
  --color-bg: #F5F1EA;
  --color-bg-alt: #EFE9DF;
  --color-bg-dark: #1A1A1A;
  --color-border: #D9D2C6;
  --color-border-strong: #B8AFA3;
  --color-surface: #FFFFFF;
  --color-surface-raised: #FBF8F3;
  --color-text: #1A1A1A;
  --color-text-muted: #8A847A;
  --color-text-on-dark: #F5F1EA;
}
```

**Usage rules:**
- Backgrounds: `bg-paper`, `bg-bg-alt`, `bg-ink`.
- Text: `text-ink`, `text-text-muted` (large only), `text-paper` on dark.
- Accent: `bg-champagne`, `text-champagne` (large text on dark only), `border-champagne`.
- Never use `text-champagne` on light backgrounds (contrast fail).

---

## 3. Typography Scale (Tailwind 4)

```css
@theme {
  --font-display: "Cormorant Garamond", Georgia, serif;
  --font-sans: "Inter", system-ui, sans-serif;

  --text-xs: 0.75rem;   /* 12px */
  --text-sm: 0.875rem;  /* 14px */
  --text-base: 1rem;    /* 16px */
  --text-lg: 1.25rem;   /* 20px */
  --text-xl: 1.5rem;    /* 24px */
  --text-2xl: 2rem;     /* 32px */
  --text-3xl: 2.5rem;   /* 40px */
  --text-4xl: 3.5rem;   /* 56px */
  --text-5xl: 5rem;     /* 80px */

  --leading-tight: 1.1;
  --leading-snug: 1.2;
  --leading-normal: 1.5;
  --leading-relaxed: 1.6;
  --tracking-tight: -0.01em;
  --tracking-normal: 0;
  --tracking-wide: 0.05em;
  --tracking-wider: 0.08em;
  --tracking-widest: 0.12em;
}
```

**Usage:** `font-display text-4xl leading-tight tracking-tight` for hero; `font-sans text-base leading-relaxed` for body.

---

## 4. Spacing Scale

Use Tailwind default 4px base (0.25rem). Extended custom:

| Token | Value | Use |
|---|---|---|
| `--spacing-1` | 4px | Tight inline |
| `--spacing-2` | 8px | Icon gaps |
| `--spacing-3` | 12px | Small padding |
| `--spacing-4` | 16px | Default padding |
| `--spacing-6` | 24px | Card padding |
| `--spacing-8` | 32px | Section inner |
| `--spacing-12` | 48px | Section gap (mobile) |
| `--spacing-16` | 64px | Section gap (tablet) |
| `--spacing-24` | 96px | Section gap (desktop) |
| `--spacing-32` | 128px | Hero/feature spacing |

**Principle:** Generous vertical rhythm; sections separated by 64–128px. Horizontal padding: 16px (mobile), 24px (tablet), 48px (desktop).

---

## 5. Layout Grid

- **Columns:** 12-column grid on desktop; 8 on tablet; 4 on mobile.
- **Gutter:** 24px (mobile), 32px (tablet), 48px (desktop).
- **Asymmetry allowed:** 7/5, 8/4 splits for editorial layouts; avoid 6/6 unless intentional.
- **Vertical grid:** 8px baseline; align to 8px increments.

---

## 6. Container Widths

| Token | Value | Use |
|---|---|---|
| `--container-sm` | 640px | Narrow text columns, forms |
| `--container-md` | 768px | Article content |
| `--container-lg` | 1024px | Standard content |
| `--container-xl` | 1280px | Wide content |
| `--container-2xl` | 1440px | Full-bleed max |
| `--container-full` | 100% | Edge-to-edge imagery |

**Rule:** Content max-width 1280px; imagery may go full-bleed. Never exceed 1440px for readable content.

---

## 7. Breakpoints (Tailwind defaults)

| Name | Min width | Target |
|---|---|---|
| `sm` | 640px | Large phones |
| `md` | 768px | Tablets |
| `lg` | 1024px | Small laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large desktops |

**Approach:** Mobile-first. Design mobile at 375px, tablet at 768px, desktop at 1280px.

---

## 8. Border Styles

- Default: `1px solid var(--color-border)` (`border-border`).
- Strong: `1px solid var(--color-border-strong)`.
- Accent: `1px solid var(--color-champagne)` (sparingly).
- No thick borders (>2px) except focus rings and dividers in editorial.
- Dividers: 1px, `border-border`, with generous vertical spacing.

---

## 9. Radius System

| Token | Value | Use |
|---|---|---|
| `--radius-none` | 0 | Images, editorial cards (sharp) |
| `--radius-sm` | 2px | Buttons, inputs |
| `--radius-md` | 4px | Cards, modals |
| `--radius-lg` | 8px | Large surfaces |
| `--radius-full` | 9999px | Pills, avatars |

**Principle:** Sharp is premium. Default to 0 for images/cards; use small radius for interactive controls. Concentric radius: outer = inner + padding.

---

## 10. Buttons

### Variants
| Variant | Style | Use |
|---|---|---|
| **Primary** | Ink fill, paper text, `radius-sm` | Primary actions (Enquire, Submit) |
| **Secondary** | Transparent, ink border + text | Secondary actions |
| **Ghost** | No border, ink text, underline on hover | Tertiary (text links styled as buttons) |
| **Accent** | Champagne fill, ink text | Reserved for key conversion (use sparingly) |

### Sizes
| Size | Height | Padding | Font |
|---|---|---|---|
| sm | 36px | 12px 16px | 14px |
| md | 44px | 16px 24px | 14px, tracking +80, uppercase |
| lg | 52px | 20px 32px | 16px |

### Rules
- Min hit area 44×44px.
- Uppercase labels with letter-spacing for navigation-style buttons.
- Hover: background shift (ink → charcoal) or border darken; 150ms ease-out.
- Active: `scale(0.98)`.
- Focus: 2px champagne outline, 2px offset.
- Disabled: 40% opacity, no pointer events.
- Transition: explicit properties (background-color, border-color, transform, box-shadow); never `transition: all`.

---

## 11. Links

- Default: ink text, underline on hover (not always).
- Inline body links: underline always, ink colour, hover champagne.
- Nav links: uppercase, tracking +120, no underline; hover opacity 0.6 or bottom border.
- Footer links: muted, hover ink.

---

## 12. Form Controls

- Inputs: 1px border `border-border`, `radius-sm`, padding 12px 16px, paper background.
- Focus: border becomes `border-ink` + 2px champagne outline offset.
- Labels: above input, 12px, uppercase, tracking +80, muted.
- Error: border `#A8544A` (error red, not in palette — add only if forms needed; note: no checkout/forms beyond enquiry), message below in 12px.
- Checkbox/radio: 16px, sharp, champagne fill when checked.
- **Note:** Forms are minimal (enquiry goes via WhatsApp). No account/login forms.

---

## 13. Cards

- **Product card:** Image (4:5) + name + (no price) + "Enquire" link. No border by default; hover lifts image slightly (scale 1.02) + reveals "Enquire". Sharp corners (radius 0).
- **Editorial card:** Full-bleed image + overlaid title; text below on hover or always visible depending on layout.
- **Surface card:** `bg-surface-raised`, `border-border`, `radius-md`, padding 24px — used for info blocks, rarely.
- No card shadows by default; use border or image outline. Layered shadow only for floating elements (modals, dropdowns).

---

## 14. Navigation

- **Header:** Fixed top, paper background (or transparent over hero with scroll-triggered solid), ink text, wordmark left, nav centre/right, "Enquire" CTA right.
- **Nav items:** Uppercase, tracking +120, 14px; 8px gap.
- **Mobile:** Hamburger → full-screen overlay menu (paper background, large nav links, staggered reveal).
- **Dropdown/mega:** Editorial — image + category links; not a dense product grid.
- **Active state:** Bottom border 1px ink or opacity.
- **Scroll behaviour:** Header shrinks slightly (padding 24→16) and gains border-bottom after scroll.

---

## 15. Image Containers

- Always define aspect ratio via `aspect-[4/5]` etc. to prevent CLS.
- `object-fit: cover` for cards; `contain` only for detail zoom.
- Lazy load below fold (`loading="lazy"`); eager for hero.
- Subtle inset outline (neutral) per make-interfaces-feel-better.
- Provide `srcset`/sizes for responsive images (implementation phase).

---

## 16. Modal & Lightbox

- **Lightbox (product gallery):** Full-screen overlay, ink at 90% opacity, image centred with prev/next, close button top-right, thumbnails below.
- **Modal (info):** Centred card, max-width 640px, `radius-md`, `bg-surface`, border; backdrop blur + scrim.
- **Motion:** Fade + scale 0.96→1, 200ms ease-out; exit 150ms.
- **Focus trap** + ESC to close + restore focus.
- **Reduced motion:** instant fade, no scale.

---

## 17. Hover & Focus States

| Element | Hover | Focus |
|---|---|---|
| Button primary | bg ink→charcoal | 2px champagne outline, 2px offset |
| Button secondary | border ink, bg paper→stone | same |
| Product card image | scale 1.02 (200ms) | outline |
| Link inline | colour ink→champagne, underline | outline |
| Nav link | opacity 0.6 or bottom border | outline |
| Image | subtle brightness 1.02 | outline |

**Focus ring:** `outline: 2px solid var(--color-champagne); outline-offset: 2px;` on `:focus-visible` only.

---

## 18. Motion Principles

- **Primary tools:** GSAP + ScrollTrigger (implementation phase). CSS transitions for micro-states.
- **Durations:** micro 100–150ms; standard 200–300ms; editorial 400–600ms; page transitions 600–800ms.
- **Easing:** `power2.out` for entrances; `power2.in` for exits; `expo.out` for hero; never bounce/elastic.
- **Principles:** transform + opacity only (compositor-friendly); no layout animation; respect `prefers-reduced-motion`.
- **Entrances:** opacity 0→1 + translateY 16–24px + optional blur 4px→0.
- **Exits:** shorter, quieter (150ms, opacity only).
- **Scroll reveals:** trigger at 80% viewport, once (not on every scroll), stagger children 60–80ms.
- **Parallax:** subtle (max 20% speed difference); disable on mobile/reduced motion.
- **No:** auto-playing carousels, looping animations, scroll-jacking, random motion.

---

## 19. Accessibility Requirements

- Contrast: body text ≥4.5:1; large text ≥3:1; UI components ≥3:1.
- Focus: visible focus ring on all interactive elements (`:focus-visible`).
- Keyboard: full navigation; skip-to-content link; modal focus trap.
- Semantics: proper heading hierarchy (one h1 per page); landmarks; alt text.
- Motion: `prefers-reduced-motion` disables non-essential animation.
- Touch targets: ≥44×44px.
- Images: descriptive alt; decorative images `alt=""`.
- Forms: labels associated; error messages announced.
- Language: `lang` attribute; page titles unique.
- Colour: never colour-only to convey meaning.

---

## 20. Token Discipline

- No ad-hoc hex values in components — use tokens.
- No new tokens without justification; prefer existing.
- Document any new token in this file before use.
- Tailwind 4: tokens defined in `@theme` in `global.css`; consumed as utility classes.