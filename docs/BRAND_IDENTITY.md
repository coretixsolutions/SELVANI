# SÉLVANI — Brand Identity

**Status:** Phase 01 deliverable. Fictional concept brand. All values are design recommendations, not verified brand assets.

---

## 1. Logo System

### 1.1 Primary Wordmark
- **Form:** "SÉLVANI" set in a high-contrast serif with sharp, slightly condensed proportions; wide letter-spacing (tracking +80 to +120) for an editorial, premium feel.
- **Case:** All caps for wordmark; mixed case for body/UI.
- **Accent:** The acute accent on É retained; it is a brand signature. Do not flatten to "SELVANI" in the wordmark (acceptable in URLs/handles).
- **Colour:** Ink on light; paper on dark. Single-colour only — no gradients, no outlines, no shadows.

### 1.2 Secondary Logo
- **Form:** "SÉLVANI" in a clean sans-serif (same as UI font) for small sizes, favicons contexts, and utility placements where serif detail is lost.
- **Use:** Footers, small headers, app-style contexts, metadata.

### 1.3 Monogram
- **Form:** "S" with a subtle vertical accent stroke echoing the É — a single letter in a square or circle container (optional) for avatars, favicons, loading states.
- **Use:** Favicon, social avatars, loading indicator, watermark at low opacity.

### 1.4 Typography Characteristics (logo)
- High contrast (thick/thin strokes), sharp serifs, slightly condensed width, wide tracking.
- Avoid: rounded terminals, geometric sans, script, or display novelty.

### 1.5 Spacing & Proportions
- Clear space around wordmark = height of the "É" (cap height) on all sides.
- Minimum size: wordmark not below 80px width on screen; below that use monogram.
- Lockup (wordmark + tagline): tagline in small caps sans, centered beneath, 1/3 of wordmark height, tracking +200.

### 1.6 Light & Dark Variations
- **Light:** Ink wordmark on paper background.
- **Dark:** Paper wordmark on ink background.
- No colour variations of the wordmark. Accent colour (Champagne) never used for the wordmark.

### 1.7 Incorrect Usage
- Do not stretch, skew, or rotate.
- Do not add drop shadows, outlines, or gradients.
- Do not place on busy imagery without a scrim.
- Do not recreate in an unapproved typeface.
- Do not use Champagne/gold as wordmark colour.
- Do not abbreviate to "S" except as the monogram.

> Note: Logo is a direction, not a finished asset. Final vector artwork requires a designer. No logo files are created in this phase.

---

## 2. Colour System

Palette philosophy: warm neutrals + deep ink + one restrained accent (champagne). No pure black/white; no saturated primaries; no gradients.

### 2.1 Primary
| Token | HEX | Use |
|---|---|---|
| `--color-ink` | `#1A1A1A` | Primary text, dark surfaces, wordmark on light |
| `--color-paper` | `#F5F1EA` | Page background (warm ivory) |
| `--color-charcoal` | `#2B2B2B` | Secondary dark surfaces, footer |

### 2.2 Secondary
| Token | HEX | Use |
|---|---|---|
| `--color-stone` | `#E8E2D8` | Surface cards, section dividers |
| `--color-taupe` | `#B8AFA3` | Muted text, borders, metadata |
| `--color-warm-grey` | `#8A847A` | Secondary text, placeholders |

### 2.3 Accent
| Token | HEX | Use |
|---|---|---|
| `--color-champagne` | `#C9A96E` | Single accent: CTAs, focus rings, key highlights |
| `--color-champagne-deep` | `#A8874A` | Hover/pressed state of accent |

### 2.4 Backgrounds
| Token | HEX | Use |
|---|---|---|
| `--color-bg` | `#F5F1EA` (paper) | Default page |
| `--color-bg-alt` | `#EFE9DF` | Alternate section (subtle shift) |
| `--color-bg-dark` | `#1A1A1A` (ink) | Dark sections (hero variants, footer) |
| `--color-bg-overlay` | `rgba(26,26,26,0.5)` | Image scrims |

### 2.5 Text
| Token | HEX | Use |
|---|---|---|
| `--color-text` | `#1A1A1A` | Body text |
| `--color-text-muted` | `#8A847A` | Secondary/captions |
| `--color-text-on-dark` | `#F5F1EA` | Text on dark surfaces |
| `--color-text-disabled` | `#B8AFA3` | Disabled states |

### 2.6 Borders & Surfaces
| Token | HEX | Use |
|---|---|---|
| `--color-border` | `#D9D2C6` | Default borders |
| `--color-border-strong` | `#B8AFA3` | Emphasis borders |
| `--color-surface` | `#FFFFFF` | Elevated cards (rare; prefer paper) |
| `--color-surface-raised` | `#FBF8F3` | Slightly raised surfaces |

### 2.7 Accessibility Contrast (WCAG 2.2 AA)
Checked against backgrounds:

| Pair | Ratio (approx) | Status |
|---|---|---|
| Ink `#1A1A1A` on Paper `#F5F1EA` | ~15.5:1 | PASS (AA/AAA) |
| Warm-grey `#8A847A` on Paper | ~3.6:1 | FAIL for small text — use for large text (≥18pt) or icons only; otherwise use taupe-darkened or ink |
| Champagne `#C9A96E` on Paper | ~2.6:1 | FAIL for text — accent is decorative/CTA fill with ink text on top, never text colour on light |
| Paper on Ink | ~15.5:1 | PASS |
| Champagne on Ink `#1A1A1A` | ~6.8:1 | PASS for large text; use for accent text on dark only at ≥18pt |
| Taupe `#B8AFA3` on Ink | ~5.9:1 | PASS for large text |

**Rules:**
- Body text minimum contrast 4.5:1 (AA) — ink on paper passes.
- Accent (champagne) is never used as body text colour on light backgrounds.
- Muted text (warm-grey) only for large text (≥18px bold / 24px) or non-text UI.
- Focus rings use champagne with 2px outline + offset; verify 3:1 against adjacent colours.

> Contrast ratios are approximate (sRGB). Verify with tooling in implementation phase.

---

## 3. Typography

### 3.1 Font Recommendations

| Role | Font | Source / License | Notes |
|---|---|---|---|
| Display headlines | **Cormorant Garamond** (or Fraunces) | Google Fonts (OFL) | High-contrast serif; editorial; free for commercial use |
| Section headings | **Cormorant Garamond** SemiBold | Google Fonts (OFL) | Consistency with display |
| Body copy | **Inter** | Google Fonts (OFL) | Neutral, highly legible, great language support |
| Product names | **Inter** Medium, letter-spacing +20 | Google Fonts (OFL) | Clean, scannable |
| Navigation | **Inter** Medium, uppercase, tracking +120 | Google Fonts (OFL) | Premium retail convention |
| Small labels / metadata | **Inter** Regular, 12–13px, tracking +60 | Google Fonts (OFL) | Tabular nums for any numbers |

**Licensing:** All recommended fonts are OFL (SIL Open Font License) via Google Fonts — free for commercial use, no attribution required, webfont hosting allowed. Verify exact license file before shipping; consider self-hosting for performance and privacy (avoid third-party font CDN tracking).

**Performance:** Limit to 2 families; use variable fonts where available; subset to Latin + extended Latin; use `font-display: swap` with size-adjust fallbacks. Do not load more than ~4 weights total.

**Language support:** Inter supports Latin + Cyrillic + Greek; Cormorant Garamond supports Latin + extended. If Arabic/CJK needed, add a complementary font (out of scope).

### 3.2 Type Scale (modular, base 16px, ratio ~1.25)

| Token | Size | Line-height | Use |
|---|---|---|---|
| `--text-xs` | 12px | 1.5 | Labels, metadata |
| `--text-sm` | 14px | 1.5 | Captions, secondary |
| `--text-base` | 16px | 1.6 | Body |
| `--text-lg` | 20px | 1.5 | Lead body, product names |
| `--text-xl` | 24px | 1.4 | Section subheads |
| `--text-2xl` | 32px | 1.3 | Section headings |
| `--text-3xl` | 40px | 1.2 | Page titles |
| `--text-4xl` | 56px | 1.1 | Hero display |
| `--text-5xl` | 80px | 1.05 | Large editorial display (desktop only) |

Mobile: scale down display sizes by ~25–30% (e.g., hero 56 → 40).

### 3.3 Typography Rules
- `text-wrap: balance` on headings; `text-wrap: pretty` on short body/captions.
- `font-variant-numeric: tabular-nums` for prices (none displayed), counts, sizes.
- Letter-spacing: display -10 to 0; body 0; nav/labels +60 to +120.
- Max line length: 65–75ch for body.
- `-webkit-font-smoothing: antialiased` at root.

---

## 4. Art Direction (summary; full detail in ART_DIRECTION.md)

- Photography: editorial, calm, natural light, muted warm palette, architectural framing, models at ease.
- Product: clean, neutral backgrounds, precise detail shots, consistent crop.
- Imagery treatment: no heavy filters; subtle contrast; occasional black-and-white for editorial sections.
- Aspect ratios: 4:5 (product portrait), 3:2 (editorial landscape), 1:1 (grid thumbnails), 16:9 (hero), 9:16 (mobile hero / story).

---

## 5. Brand Asset Licensing Concerns

- Fonts: OFL (free commercial). Self-host recommended.
- Photography: not yet sourced; if using stock, verify commercial license and model releases. Prefer commissioned/owned imagery for a real brand.
- No logos, trademarks, or brand names of other companies may be used.
- Concept brand: do not imply real operations, customers, or history.