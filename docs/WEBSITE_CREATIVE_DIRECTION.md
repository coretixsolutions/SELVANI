# SÉLVANI — Website Creative Direction

**Status:** Phase 01 deliverable. Creative direction only — no pages, components, or code created. Fictional concept brand.

**Business rules (non-negotiable):** No prices displayed. No cart/checkout. No customer accounts. No payment gateway. Product enquiries via WhatsApp only. Product options selectable where relevant. WhatsApp enquiry links include product info + selected options. No fake contact details/WhatsApp numbers.

---

## 1. Overall Visual Hierarchy & Interaction Principles

- **Image-first:** Imagery leads; text supports. Never lead with copy blocks.
- **One idea per viewport:** Each scroll section communicates a single message.
- **Generous whitespace:** Breathing room is the brand signal.
- **Quiet CTAs:** "Enquire" not "Buy"; text links over loud buttons.
- **Progressive disclosure:** Details reveal on interaction (hover, click) rather than all at once.
- **No urgency:** No countdowns, stock badges, or "limited" labels.
- **Predictable navigation:** Standard placements; no hidden menus beyond mobile.
- **Performance:** Lazy images, minimal JS, no auto-play video by default.

---

## 2. Navigation & Header

- **Layout:** Logo left; primary nav (Collections, Story, Journal, About, Contact) centre/right; "Enquire" text CTA far right; mobile hamburger.
- **Style:** Paper background; ink text; uppercase tracked labels; bottom border appears on scroll.
- **Behaviour:** Sticky; shrinks padding on scroll; transparent over hero with scrim on scroll.
- **Mobile:** Full-screen overlay menu with large links, staggered fade-in, close button top-right.
- **Search:** Not in scope (no e-commerce search needed); optional later.

---

## 3. Hero Section

- **Concept:** Full-bleed editorial image (16:9 desktop / 9:16 mobile) with minimal overlay text: wordmark or short headline + one-line subhead + "Explore the Collection" text link.
- **Text placement:** Bottom-left or centre-left; never centred over the model's face.
- **Motion:** Slow fade-in of image (opacity + slight scale 1.02→1); text fades up 200ms after image. No auto-play video unless approved.
- **Avoid:** Carousels, multiple CTAs, promotional banners, countdowns.

---

## 4. Collection Sections

- **Layout:** Editorial chapters — full-bleed image + title + short line + "View Collection" link; then a 2–3 column product grid.
- **Grid:** 3 columns desktop, 2 tablet, 1–2 mobile; 4:5 product cards.
- **Pacing:** Alternate image-left/text-right and text-left/image-right; full-bleed breaks between.
- **Filters:** Minimal — category, colour, size (as chips). No sort-by-price (no prices).

---

## 5. Product Cards

- **Content:** Image (4:5), product name, short descriptor (material), "Enquire" link. **No price.**
- **Hover:** Image scales 1.02; "Enquire" underline appears; optional second image (back view) cross-fades.
- **No:** Star ratings, review counts, "New"/"Sale" badges, price, stock status.

---

## 6. Product Detail Experience (PDP)

- **Layout:** Image gallery left (large 4:5, thumbnails below or swipe), details right (name, material, description, options, enquiry).
- **Options:** Colour swatches + size selector (chips). Selected state clearly marked. Unavailable sizes shown disabled (not hidden).
- **Enquiry:** "Enquire via WhatsApp" button (accent or primary). Clicking opens WhatsApp with pre-filled message: product name + selected colour/size + optional note field.
- **No WhatsApp number displayed** until provided; link is placeholder pending number.
- **Details:** Material, care, dimensions, origin — factual, concise.
- **Gallery:** Lightbox on click; zoom on hover (desktop).
- **No:** Price, cart, "Add to bag", quantity, shipping estimates, reviews, "customers also bought".

---

## 7. Brand Story Section

- **Format:** Editorial essay — full-bleed image + 2–3 short paragraphs + pull quote. Not a corporate "About Us".
- **Tone:** Quiet, declarative; values as statements, not bullet lists.
- **Imagery:** Behind-the-scenes, material, craft detail.
- **Length:** Short; let images carry weight.

---

## 8. Editorial Campaign Section

- **Format:** Full-bleed image, large display headline, one line of copy, "View Collection" link.
- **Pacing:** One campaign per scroll; high impact, low density.
- **Motion:** Parallax on image (subtle); text fade-up on enter.

---

## 9. Newsletter / Brand Updates Section

- **Framing:** "Join the SÉLVANI list" — brand updates, not promotions. No discount incentive.
- **Fields:** Email only. Submit button.
- **Copy:** "Quiet updates. No noise." or similar.
- **Privacy:** Link to privacy note; no tracking beyond necessary.
- **Note:** Requires email service decision later (out of scope; no provider chosen).

---

## 10. Footer

- **Layout:** 4 columns: Brand (wordmark + one line), Shop (collections), Company (story, journal, contact), Legal (privacy, terms). Bottom row: copyright + social icons (Lucide).
- **Style:** Dark (ink background, paper text), minimal.
- **No:** Newsletter (already above), app badges, trust badges, "powered by" clutter.
- **WhatsApp:** Contact link uses placeholder until number provided.

---

## 11. Visual Hierarchy Summary

1. Hero image + headline (largest).
2. Collection editorial image + title.
3. Product grid (medium).
4. Brand story (text + image).
5. Campaign feature.
6. Newsletter.
7. Footer (densest, smallest).

Whitespace increases as you move up the hierarchy; density increases downward.

---

## 12. Interaction Principles

- **Hover reveals, never hides:** Important info visible by default; hover adds, doesn't replace.
- **One primary action per section.**
- **Motion is purposeful:** reveals, focus, feedback — never decoration.
- **Scroll is linear:** no horizontal scroll-jacking except optional product carousels with drag.
- **Touch-first:** all interactions work on touch; hover is enhancement.
- **Feedback within 100ms:** button press, link hover, form focus.
- **No modal for marketing:** modals only for product gallery/info.