// SÉLVANI — catalogue data types
// Concept content only. No prices, stock, ratings or sales data are represented.

import type { ImageMetadata } from 'astro';

export type CollectionSlug = 'tailoring' | 'knitwear' | 'outerwear' | 'essentials' | 'evening';

export interface Collection {
  readonly slug: CollectionSlug;
  readonly name: string;
  readonly index: string;
  readonly tagline: string;
  readonly summary: string;
  readonly paragraphs: readonly string[];
  readonly hero: ImageMetadata;
  readonly heroAlt: string;
  readonly note: string;
}

export interface ColourOption {
  readonly name: string;
  readonly hex: string;
}

export interface Product {
  readonly slug: string;
  readonly name: string;
  readonly collection: CollectionSlug;
  readonly tagline: string;
  readonly description: readonly string[];
  readonly primaryImage: ImageMetadata;
  readonly primaryImageAlt: string;
  readonly gallery: readonly { readonly src: ImageMetadata; readonly alt: string }[];
  readonly sizes: readonly string[];
  readonly colours: readonly ColourOption[];
  readonly material: string;
  readonly construction: string;
  readonly care: string;
  readonly fit: string;
}

export interface RelatedProduct {
  readonly slug: string;
  readonly name: string;
  readonly collection: CollectionSlug;
  readonly primaryImage: ImageMetadata;
  readonly primaryImageAlt: string;
  readonly tagline: string;
}
