// SÉLVANI — conceptual product catalogue
// Fictional concept pieces. No prices, stock, ratings, reviews or sales data.

import collectionTailoring from '@assets/images/collection-tailoring.jpg';
import atelierDetail from '@assets/images/atelier-detail.jpg';
import productKnit from '@assets/images/product-knit.jpg';
import knitDetail from '@assets/images/knit-detail.jpg';
import lookbookImage from '@assets/images/lookbook-image.jpg';
import heroPortrait from '@assets/images/hero-portrait.jpg';
import productShirt from '@assets/images/product-shirt.jpg';
import productTrousers from '@assets/images/product-trousers.jpg';
import productCardigan from '@assets/images/product-cardigan.jpg';
import productRollneck from '@assets/images/product-rollneck.jpg';
import productCargoat from '@assets/images/product-cargoat.jpg';
import productOvercoat from '@assets/images/product-overcoat.jpg';
import detailWoolweave from '@assets/images/detail-woolweave.jpg';
import detailCottonpoplin from '@assets/images/detail-cottonpoplin.jpg';
import detailCableknit from '@assets/images/detail-cableknit.jpg';
import detailMerinorib from '@assets/images/detail-merinorib.jpg';
import detailCoatstitch from '@assets/images/detail-coatstitch.jpg';

import type { Product, CollectionSlug } from './types';

const sizes = ['XS', 'S', 'M', 'L', 'XL'] as const;

const products: readonly Product[] = [
  {
    slug: 'the-unlined-blazer',
    name: 'The Unlined Blazer',
    collection: 'tailoring',
    tagline: 'A shoulder that holds, a body that moves.',
    description: [
      'An unstructured blazer in charcoal wool flannel. The shoulder carries the line; the body is cut to move without lining.',
      'Two patch pockets, a single vent, and a lapel that rolls naturally. Made to be worn open, over a shirt or knit.',
    ],
    primaryImage: collectionTailoring,
    primaryImageAlt:
      'Charcoal wool blazer worn over a cream shirt, close crop of the shoulder and lapel.',
    gallery: [
      {
        src: collectionTailoring,
        alt: 'Charcoal wool blazer worn over a cream shirt, close crop of the shoulder and lapel.',
      },
      { src: detailWoolweave, alt: 'Close-up of charcoal wool flannel weave.' },
    ],
    sizes,
    colours: [
      { name: 'Ink', hex: '#1a1a1a' },
      { name: 'Stone', hex: '#e8e2d8' },
    ],
    material: 'Charcoal wool flannel, 320 gsm.',
    construction: 'Unlined body; half-canvas at the chest; hand-finished lapel roll; single vent.',
    care: 'Dry clean only. Press with a cloth between iron and cloth. Hang on a shaped hanger.',
    fit: 'Relaxed through the chest and shoulder; slightly tapered at the waist. Size up for layering.',
  },
  {
    slug: 'the-column-shirt',
    name: 'The Column Shirt',
    collection: 'tailoring',
    tagline: 'Cotton with structure. A collar that keeps its line.',
    description: [
      'A straight-cut shirt in cream cotton poplin. The collar is cut to stand; the body is cut to fall without pulling.',
      'A single chest pocket, mother-of-pearl buttons, and a hem that sits flat whether tucked or untucked.',
    ],
    primaryImage: productShirt,
    primaryImageAlt: 'Cream cotton poplin shirt with a button-front chest, no face visible.',
    gallery: [
      {
        src: productShirt,
        alt: 'Cream cotton poplin shirt with a button-front chest, no face visible.',
      },
      { src: detailCottonpoplin, alt: 'Close-up of cream cotton poplin fabric weave.' },
    ],
    sizes,
    colours: [
      { name: 'Chalk', hex: '#f5f1ea' },
      { name: 'Ink', hex: '#1a1a1a' },
    ],
    material: 'Cream cotton poplin, 120 gsm.',
    construction:
      'Single-needle seams; mother-of-pearl buttons; fused collar and cuff; box pleat at the back.',
    care: 'Machine wash cold, gentle cycle. Iron while slightly damp. Do not tumble dry.',
    fit: 'Straight cut with room at the chest. Take your usual size.',
  },
  {
    slug: 'the-wide-trouser',
    name: 'The Wide Trouser',
    collection: 'tailoring',
    tagline: 'Weight in the cloth, ease in the leg.',
    description: [
      'A wide-leg trouser in charcoal wool flannel, cut to sit high on the waist and fall to the floor.',
      'A single pleat, a side adjuster, and a waistband that is clean at the front. Made to be worn with the blazer or alone.',
    ],
    primaryImage: productTrousers,
    primaryImageAlt: 'Charcoal wool flannel wide-leg trousers, photographed from waist to hem.',
    gallery: [
      {
        src: productTrousers,
        alt: 'Charcoal wool flannel wide-leg trousers, photographed from waist to hem.',
      },
      { src: detailWoolweave, alt: 'Close-up of charcoal wool flannel weave.' },
    ],
    sizes,
    colours: [
      { name: 'Ink', hex: '#1a1a1a' },
      { name: 'Stone', hex: '#e8e2d8' },
    ],
    material: 'Charcoal wool flannel, 320 gsm.',
    construction: 'Single pleat; side adjusters; French bearer; unlined to the knee, lined below.',
    care: 'Dry clean only. Press with a cloth. Hang by the hem or fold at the crease.',
    fit: 'High waist, wide through the leg. Size down if between sizes.',
  },
  {
    slug: 'the-ribbed-crew',
    name: 'The Ribbed Crew',
    collection: 'knitwear',
    tagline: 'Fine merino, a rib that holds.',
    description: [
      'A crew neck in fine merino, knit in a tight rib that holds its shape through wear and washing.',
      'A set-in sleeve, a ribbed hem that sits at the hip, and a neckline that does not stretch open.',
    ],
    primaryImage: knitDetail,
    primaryImageAlt:
      'Oversized cream ribbed knit sweater held at the cuff, photographed in daylight.',
    gallery: [
      {
        src: knitDetail,
        alt: 'Oversized cream ribbed knit sweater held at the cuff, photographed in daylight.',
      },
      { src: detailMerinorib, alt: 'Close-up of fine-gauge merino ribbing.' },
    ],
    sizes,
    colours: [
      { name: 'Chalk', hex: '#f5f1ea' },
      { name: 'Ink', hex: '#1a1a1a' },
      { name: 'Camel', hex: '#c9a96e' },
    ],
    material: 'Fine merino, 14 gauge.',
    construction: 'Fully fashioned; set-in sleeves; hand-linked neckline; tubular ribbed hem.',
    care: 'Hand wash cold or dry clean. Dry flat. Do not hang when wet.',
    fit: 'Relaxed through the body. Take your usual size.',
  },
  {
    slug: 'the-merino-cardigan',
    name: 'The Merino Cardigan',
    collection: 'knitwear',
    tagline: 'Open, layered, unhurried.',
    description: [
      'A cardigan in fine merino, knit to sit open over a shirt or tee. The front bands are narrow and the buttons are mother-of-pearl.',
      'A shawl collar that folds back, patch pockets, and a length that sits below the hip.',
    ],
    primaryImage: productCardigan,
    primaryImageAlt: 'Oatmeal merino cardigan worn open over a cream tee, torso crop.',
    gallery: [
      {
        src: productCardigan,
        alt: 'Oatmeal merino cardigan worn open over a cream tee, torso crop.',
      },
      { src: detailCableknit, alt: 'Close-up of cream cable-knit wool yarn stitch pattern.' },
    ],
    sizes,
    colours: [
      { name: 'Chalk', hex: '#f5f1ea' },
      { name: 'Camel', hex: '#c9a96e' },
    ],
    material: 'Fine merino, 12 gauge.',
    construction: 'Fully fashioned; shawl collar; hand-linked seams; mother-of-pearl buttons.',
    care: 'Hand wash cold or dry clean. Dry flat. Store folded.',
    fit: 'Relaxed and long. Size down for a closer fit.',
  },
  {
    slug: 'the-roll-neck',
    name: 'The Roll Neck',
    collection: 'knitwear',
    tagline: 'Fine gauge, close to the skin.',
    description: [
      'A roll neck in fine-gauge merino, cut close to the body and long enough to tuck or leave out.',
      'A collar that sits without collapsing, and a weight that layers under tailoring without bulk.',
    ],
    primaryImage: productRollneck,
    primaryImageAlt: 'Fine-gauge ink-black merino roll neck, torso crop.',
    gallery: [
      { src: productRollneck, alt: 'Fine-gauge ink-black merino roll neck, torso crop.' },
      { src: detailMerinorib, alt: 'Close-up of fine-gauge merino ribbing.' },
    ],
    sizes,
    colours: [
      { name: 'Ink', hex: '#1a1a1a' },
      { name: 'Chalk', hex: '#f5f1ea' },
    ],
    material: 'Fine-gauge merino, 18 gauge.',
    construction: 'Fully fashioned; tubular roll collar; hand-linked seams; ribbed cuffs and hem.',
    care: 'Hand wash cold. Dry flat. Do not iron the collar.',
    fit: 'Close to the body. Take your usual size, or size up for layering.',
  },
  {
    slug: 'the-long-coat',
    name: 'The Long Coat',
    collection: 'outerwear',
    tagline: 'The piece the wardrobe is built around.',
    description: [
      'A long coat in taupe wool, cut to sit over tailoring with enough length to wear open and enough weight to wear closed.',
      'A notched lapel, a single vent, and a lining kept to the minimum the cloth allows.',
    ],
    primaryImage: lookbookImage,
    primaryImageAlt: 'Back view of a long taupe wool overcoat in a plaster-walled room.',
    gallery: [
      {
        src: lookbookImage,
        alt: 'Back view of a long taupe wool overcoat in a plaster-walled room.',
      },
      {
        src: detailCoatstitch,
        alt: 'Close-up of hand-stitched seam on charcoal wool coat fabric.',
      },
    ],
    sizes,
    colours: [
      { name: 'Taupe', hex: '#b8afa3' },
      { name: 'Ink', hex: '#1a1a1a' },
    ],
    material: 'Taupe wool, 420 gsm.',
    construction:
      'Half-canvas; notched lapel; single vent; minimal lining; hand-finished buttonholes.',
    care: 'Dry clean only. Brush after wear. Store on a shaped hanger with room to breathe.',
    fit: 'Generous through the shoulder and chest. Size down if between sizes.',
  },
  {
    slug: 'the-car-coat',
    name: 'The Car Coat',
    collection: 'outerwear',
    tagline: 'Shorter, lighter, for the in-between months.',
    description: [
      'A car coat in camel wool, cut to the hip. Made for the months that are neither winter nor autumn.',
      'A stand collar, two patch pockets, and a length that sits clear of the trouser.',
    ],
    primaryImage: productCargoat,
    primaryImageAlt: 'Short camel wool car coat seen from the back, knee-length silhouette.',
    gallery: [
      { src: productCargoat, alt: 'Short camel wool car coat seen from the back.' },
      { src: detailCoatstitch, alt: 'Close-up of hand-stitched seam on wool coat fabric.' },
    ],
    sizes,
    colours: [
      { name: 'Camel', hex: '#c9a96e' },
      { name: 'Stone', hex: '#e8e2d8' },
    ],
    material: 'Camel wool, 380 gsm.',
    construction: 'Half-canvas; stand collar; patch pockets; single vent; minimal lining.',
    care: 'Dry clean only. Brush after wear. Store on a shaped hanger.',
    fit: 'Straight through the body. Take your usual size.',
  },
  {
    slug: 'the-wool-overcoat',
    name: 'The Wool Overcoat',
    collection: 'outerwear',
    tagline: 'Heavier cloth, longer wear.',
    description: [
      'A heavier overcoat in charcoal wool-cashmere, cut long and straight. Made for the coldest months and the longest wear.',
      'A peak lapel, a single back vent, and a cloth weight that does not need lining to hold its shape.',
    ],
    primaryImage: productOvercoat,
    primaryImageAlt: 'Charcoal wool overcoat seen from the front, knee-length, no face visible.',
    gallery: [
      { src: productOvercoat, alt: 'Charcoal wool overcoat seen from the front, knee-length.' },
      { src: detailCoatstitch, alt: 'Close-up of hand-stitched seam on wool coat fabric.' },
    ],
    sizes,
    colours: [
      { name: 'Ink', hex: '#1a1a1a' },
      { name: 'Camel', hex: '#c9a96e' },
    ],
    material: 'Charcoal wool-cashmere, 520 gsm.',
    construction:
      'Full canvas; peak lapel; single vent; minimal lining; hand-finished buttonholes.',
    care: 'Dry clean only. Brush after wear. Store on a shaped hanger with room to breathe.',
    fit: 'Generous and straight. Size down if between sizes.',
  },
  {
    slug: 'the-relaxed-tee',
    name: 'The Relaxed Tee',
    collection: 'essentials',
    tagline: 'Soft cotton, a cut that settles.',
    description: [
      'A relaxed tee in soft cotton jersey, cut to sit at the hip with a neckline that keeps its shape.',
      'A single piece for the base of a wardrobe — worn alone, under a blazer, or layered beneath a coat.',
    ],
    primaryImage: productKnit,
    primaryImageAlt: 'Soft cream cotton jersey tee, relaxed fit, torso crop.',
    gallery: [
      { src: productKnit, alt: 'Soft cream cotton jersey tee, relaxed fit, torso crop.' },
      { src: detailCottonpoplin, alt: 'Close-up of cotton jersey fabric.' },
    ],
    sizes,
    colours: [
      { name: 'Chalk', hex: '#f5f1ea' },
      { name: 'Ink', hex: '#1a1a1a' },
      { name: 'Stone', hex: '#e8e2d8' },
    ],
    material: 'Soft cotton jersey, 180 gsm.',
    construction: 'Set-in sleeves; ribbed neckline; cover-stitched hem; side seams.',
    care: 'Machine wash cold, gentle cycle. Dry flat. Do not tumble dry.',
    fit: 'Relaxed through the body. Take your usual size, or size down for a closer fit.',
  },
  {
    slug: 'the-day-trouser',
    name: 'The Day Trouser',
    collection: 'essentials',
    tagline: 'Washed twill, ease without effort.',
    description: [
      'A day trouser in washed cotton twill, cut with a straight leg and a waistband that sits comfortably at the natural waist.',
      'Made for repetition — worn with the tee, with a shirt, or with the blazer when the day asks for more.',
    ],
    primaryImage: productTrousers,
    primaryImageAlt: 'Straight-leg washed cotton twill trouser in stone, waist to hem.',
    gallery: [
      {
        src: productTrousers,
        alt: 'Straight-leg washed cotton twill trouser in stone, waist to hem.',
      },
      { src: detailWoolweave, alt: 'Close-up of washed cotton twill weave.' },
    ],
    sizes,
    colours: [
      { name: 'Stone', hex: '#e8e2d8' },
      { name: 'Ink', hex: '#1a1a1a' },
      { name: 'Taupe', hex: '#b8afa3' },
    ],
    material: 'Washed cotton twill, 260 gsm.',
    construction: 'Straight leg; side pockets; back welt pocket; clean waistband; no pleat.',
    care: 'Machine wash cold. Iron while slightly damp. Do not tumble dry.',
    fit: 'Straight through the leg. Take your usual size.',
  },
  {
    slug: 'the-silk-blend-shirt',
    name: 'The Silk-Blend Shirt',
    collection: 'evening',
    tagline: 'Catches light without shine.',
    description: [
      'A shirt in a silk-cotton blend, cut with a clean collar and a body that falls without pulling.',
      'Made for the evening — worn open over a tee or buttoned to the collar, with a trouser that holds a line.',
    ],
    primaryImage: productShirt,
    primaryImageAlt: 'Silk-cotton blend shirt in ink, button-front, torso crop.',
    gallery: [
      { src: productShirt, alt: 'Silk-cotton blend shirt in ink, button-front, torso crop.' },
      { src: detailCottonpoplin, alt: 'Close-up of silk-cotton blend fabric.' },
    ],
    sizes,
    colours: [
      { name: 'Ink', hex: '#1a1a1a' },
      { name: 'Chalk', hex: '#f5f1ea' },
    ],
    material: 'Silk-cotton blend, 110 gsm.',
    construction: 'Single-needle seams; mother-of-pearl buttons; clean collar; curved hem.',
    care: 'Dry clean or hand wash cold. Iron on low with a cloth. Do not tumble dry.',
    fit: 'Straight cut with room at the chest. Take your usual size.',
  },
  {
    slug: 'the-fluid-trouser',
    name: 'The Fluid Trouser',
    collection: 'evening',
    tagline: 'Moves with the body, holds a line at rest.',
    description: [
      'A fluid trouser in fine wool, cut to fall from the hip with a clean front and a hem that grazes the shoe.',
      'Made for the evening — worn with the silk-blend shirt, or with a knit when the night is cooler.',
    ],
    primaryImage: lookbookImage,
    primaryImageAlt: 'Fluid wool trouser in charcoal, waist to hem, evening light.',
    gallery: [
      { src: lookbookImage, alt: 'Fluid wool trouser in charcoal, waist to hem.' },
      { src: detailWoolweave, alt: 'Close-up of fine wool cloth weave.' },
    ],
    sizes,
    colours: [
      { name: 'Ink', hex: '#1a1a1a' },
      { name: 'Taupe', hex: '#b8afa3' },
    ],
    material: 'Fine wool, 220 gsm.',
    construction: 'Flat front; side pockets; back welt; clean waistband; full length.',
    care: 'Dry clean only. Press with a cloth. Hang by the hem.',
    fit: 'Fluid through the leg, high at the waist. Size down if between sizes.',
  },
] as const;

export const allProducts: readonly Product[] = products;

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCollection(collection: CollectionSlug): Product[] {
  return products.filter((product) => product.collection === collection);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCollection = products.filter(
    (candidate) => candidate.collection === product.collection && candidate.slug !== product.slug,
  );
  if (sameCollection.length >= limit) return sameCollection.slice(0, limit);
  const others = products.filter(
    (candidate) => candidate.collection !== product.collection && candidate.slug !== product.slug,
  );
  return [...sameCollection, ...others].slice(0, limit);
}
