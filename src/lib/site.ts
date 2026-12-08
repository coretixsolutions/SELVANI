// SÉLVANI — shared site data
// Phase 04: navigation points at the collections overview and homepage sections.

export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export const siteName = 'SÉLVANI';
export const tagline = 'Quiet by design.';

export const navLinks: readonly NavLink[] = [
  { label: 'Collections', href: '/collections' },
  { label: 'Campaign', href: '/#campaign' },
  { label: 'Philosophy', href: '/#philosophy' },
];
