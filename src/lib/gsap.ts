// SÉLVANI — GSAP configuration
// Registers ScrollTrigger for future use. No animation code lives here.
// Import this module where GSAP is needed: `import { gsap, ScrollTrigger } from '@lib/gsap'`.

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Sensible defaults aligned with MOTION_DIRECTION.md
gsap.defaults({
  ease: 'power2.out',
  duration: 0.5,
});

export { gsap, ScrollTrigger };
