# SÉLVANI — Motion Direction

**Status:** Phase 01 deliverable. Direction only — no animations implemented, no packages installed. GSAP + ScrollTrigger will be the primary implementation tools in a later phase. CSS transitions for micro-states.

---

## 1. Motion Language

**Character:** Slow, deliberate, editorial. Motion feels like turning a page, not a UI demo. Nothing bounces, nothing loops, nothing demands attention.

**Rules:**
- Transform + opacity only (compositor-friendly).
- No layout animation (width/height/top/left).
- No auto-play carousels or looping motion.
- Respect `prefers-reduced-motion` (disable non-essential motion).
- One motion idea per section.

---

## 2. Durations & Easing

| Category | Duration | Easing |
|---|---|---|
| Micro (hover, press, focus) | 100–150ms | ease-out |
| Standard (reveal, fade) | 200–300ms | power2.out |
| Editorial (section entrance) | 400–600ms | power2.out / expo.out |
| Page transition | 600–800ms | power2.inOut |
| Exit | 150ms (shorter than enter) | power2.in |

**Easing tokens (GSAP):** `power2.out` (enter), `power2.in` (exit), `expo.out` (hero), `power2.inOut` (page). No elastic/bounce/back.

---

## 3. Page Entrance

- Fade + slight translateY (20–24px) of main content; 400ms; triggered once on load.
- Header fades in separately, slightly earlier (200ms).
- Hero image: opacity 0→1 + scale 1.02→1, 800ms expo.out; text fades up 200ms after image starts.
- Reduced motion: instant opacity, no transform.

---

## 4. Hero Animation

- Image: slow scale 1.04→1 over 1.2s (subtle Ken-Burns, very slow) — optional; default static with fade-in only.
- Text: fade-up 24px, 400ms, delayed 300ms.
- Scroll: hero parallax (image moves at 0.85× scroll speed) — disable on mobile/reduced motion.
- No video autoplay unless explicitly approved.

---

## 5. Scroll Reveal

- Trigger: when element reaches 80% of viewport (ScrollTrigger `start: "top 80%"`).
- Animation: opacity 0→1 + translateY 24→0 + blur 4px→0; 500ms power2.out.
- Stagger children: 60–80ms.
- **Once:** `once: true` — do not replay on scroll up.
- Reduced motion: instant (no transform/blur), opacity only or none.

---

## 6. Image Hover

- Product card image: scale 1.02, 300ms power2.out; optional second image cross-fade (opacity) 200ms.
- Editorial image: subtle brightness 1.02 or scale 1.01; 200ms.
- No rotation, no 3D tilt (too playful).
- Touch: no hover state; tap opens detail.

---

## 7. Navigation Interactions

- Header shrink on scroll: padding 24→16px, 200ms ease-out; border-bottom fades in.
- Mobile menu: full-screen overlay fades in 200ms; nav links stagger fade-up 60ms each.
- Dropdown/mega: fade + translateY -8px→0, 200ms; close on mouse-leave with 100ms delay.
- Active link: bottom border slides in (width 0→100%) 200ms.

---

## 8. Product Gallery Interactions

- Thumbnail click: main image cross-fade 200ms + slight scale.
- Lightbox open: overlay fade 200ms; image scale 0.96→1, 300ms.
- Swipe (mobile): horizontal drag with momentum; snap to image.
- Zoom (desktop): on hover, cursor becomes magnifier; scale 1.5 within container (transform only).
- Reduced motion: instant swap, no scale.

---

## 9. Modal & Lightbox Behaviour

- Open: backdrop fade 200ms; panel scale 0.96→1 + opacity, 250ms.
- Close: reverse, 150ms.
- Focus trap; ESC closes; click backdrop closes.
- Body scroll lock while open.
- Reduced motion: fade only.

---

## 10. Button Feedback

- Hover: background shift 150ms ease-out.
- Press: scale 0.98, 100ms; release 150ms.
- Loading: spinner (Lucide) replaces label; button disabled.
- Success: brief check icon swap (cross-fade) 200ms.
- Disable press-scale via `prefers-reduced-motion`.

---

## 11. Reduced-Motion Alternatives

When `prefers-reduced-motion: reduce`:
- Disable parallax, scale-on-hover, scroll reveals (show content immediately).
- Keep opacity fades (short, 100ms) or remove entirely.
- Keep focus rings and button press (functional, not decorative) but remove scale.
- No animated carousels; show static grid.
- Provide a manual toggle if needed (optional).

---

## 12. Motion Anti-Patterns (avoid)

- Auto-playing video/audio.
- Infinite loops (spinners only).
- Scroll-jacking / horizontal scroll hijacking.
- Parallax on mobile.
- Bounce/elastic easing.
- Animating layout properties.
- Motion that delays content access.
- Motion without reduced-motion fallback.

---

## 13. Implementation Notes (future phase)

- Use `@gsap/react` `useGSAP` hook in React islands.
- Register ScrollTrigger once globally.
- Cleanup on unmount (useGSAP handles).
- Prefer CSS transitions for hover/focus (retargetable).
- Use GSAP for scroll reveals, page transitions, lightbox.
- Measure with Lighthouse/CLS; ensure no CLS from animation.