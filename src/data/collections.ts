// SÉLVANI — collection catalogue
// Concept content only. No inventory, pricing or availability claims.

import tailoringHero from '@assets/images/collection-tailoring.jpg';
import knitHero from '@assets/images/knit-detail.jpg';
import outerwearHero from '@assets/images/lookbook-image.jpg';
import essentialsHero from '@assets/images/hero-landscape.jpg';
import eveningHero from '@assets/images/campaign-editorial.jpg';

import type { Collection } from './types';

export const collections: readonly Collection[] = [
  {
    slug: 'tailoring',
    name: 'Tailoring',
    index: '01',
    tagline: 'Structured wool. A shoulder that holds, an unlined body that moves.',
    summary:
      'A small study in structured wool: blazer, shirt, trouser. Cut with a shoulder that holds and a body that does not need lining.',
    paragraphs: [
      'Tailoring at SÉLVANI is architectural. The shoulder is built to hold its line; the body is cut to move. Wool flannel and cotton poplin are chosen for how they take a press and how they age, not for how they photograph.',
      'Each piece is unlined where it can be, so the cloth does the work. Seams are finished by hand where the eye lands. There is no ornament beyond proportion.',
    ],
    hero: tailoringHero,
    heroAlt:
      'Structured charcoal wool blazer worn over a cream shirt, close crop in soft daylight.',
    note: 'Wool flannel and cotton poplin. Unlined. Hand-finished.',
  },
  {
    slug: 'knitwear',
    name: 'Knitwear',
    index: '02',
    tagline: 'Fine merino, hand-finished. Volume that keeps its shape.',
    summary:
      'Fine merino in two weights: a daily crew and a cardigan, plus a roll neck for the colder months. Volume that keeps its shape.',
    paragraphs: [
      'Knitwear is where SÉLVANI is most at home. Fine merino, knit to gauge and finished by hand — necklines, cuffs and hems that do not lose their line after washing.',
      'The silhouette is generous without being loose. Each piece is designed to sit over tailoring or on its own, and to be worn open, layered and unhurried.',
    ],
    hero: knitHero,
    heroAlt: 'Oversized cream ribbed knit sweater held at the cuff, photographed in daylight.',
    note: 'Fine merino. Hand-finished hems. Two weights.',
  },
  {
    slug: 'outerwear',
    name: 'Outerwear',
    index: '03',
    tagline: 'The long coat. Cut generously, made to be kept.',
    summary:
      'Three coats cut generously: a long coat, a car coat, and a heavier overcoat. Made in wool and wool-cashmere to be kept for years.',
    paragraphs: [
      'Outerwear is the largest commitment in a wardrobe, and SÉLVANI treats it that way. Coats are cut generously to sit over tailoring, with enough length to be worn open and enough weight to be worn closed.',
      'Cloth is wool and wool-cashmere, chosen for warmth without stiffness. Lining is kept minimal; structure is carried by the cloth itself.',
    ],
    hero: outerwearHero,
    heroAlt: 'Back view of a long taupe wool overcoat in a plaster-walled room.',
    note: 'Wool and wool-cashmere. Minimal lining. Cut to be kept.',
  },
  {
    slug: 'essentials',
    name: 'Essentials',
    index: '04',
    tagline: 'The quiet foundations. Pieces that hold the rest together.',
    summary:
      'A considered foundation: a relaxed tee, a refined day trouser. Clean lines in honest cloth, made to be reached for without thought.',
    paragraphs: [
      'Essentials are the pieces that do not ask for attention. They sit beneath a coat, beside tailoring, or on their own when the day asks for less. The cut is relaxed but deliberate; the cloth is chosen for comfort that keeps its shape.',
      'SÉLVANI approaches the everyday with the same restraint as the rest of the wardrobe. No logos, no excess detail — only proportion, fabric and a finish that holds up to repetition.',
    ],
    hero: essentialsHero,
    heroAlt:
      'A figure in a long charcoal wool coat over a cream knit, standing in a plaster-walled room in soft window light.',
    note: 'Cotton jersey and washed twill. Relaxed cut. Made for repetition.',
  },
  {
    slug: 'evening',
    name: 'Evening',
    index: '05',
    tagline: 'After hours, the same restraint. Darker cloth, sharper line.',
    summary:
      'Two pieces for the evening: a silk-blend shirt and a fluid evening trouser. The same discipline, drawn in darker tones and finer cloth.',
    paragraphs: [
      'Evening at SÉLVANI does not mean ornament. It means a quieter confidence — a shirt that catches light without shine, a trouser that moves with the body and holds a clean line at rest.',
      'Cloth is finer, darker and chosen for how it falls after dusk. The silhouette remains restrained: no decoration, only the precision of the cut and the weight of the fabric.',
    ],
    hero: eveningHero,
    heroAlt:
      'Two figures in wool coats standing apart in a pale limestone courtyard under diffuse daylight.',
    note: 'Silk blend and fluid wool. Dark tones. Cut for after hours.',
  },
] as const;

export function getCollection(slug: string): (typeof collections)[number] | undefined {
  return collections.find((collection) => collection.slug === slug);
}

export function getCollectionName(slug: string): string {
  return getCollection(slug)?.name ?? slug;
}
