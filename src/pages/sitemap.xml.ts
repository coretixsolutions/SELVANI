// SÉLVANI — sitemap.xml endpoint (static build output)
import { collections } from '@data/collections';
import { allProducts } from '@data/products';

// Origin is derived from Astro.site (configured via PUBLIC_SITE_URL in
// astro.config.mjs). Falls back to the documented placeholder origin until a
// real domain is configured. See docs/PRODUCTION_CONFIGURATION.md.
export function GET({ site }: { site?: URL }) {
  const SITE = (site ?? new URL('https://selvani.example')).origin;
  const urls: string[] = [
    '/',
    '/collections',
    ...collections.map((c) => `/collections/${c.slug}`),
    ...allProducts.map((p) => `/products/${p.slug}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (path) => `  <url>
    <loc>${SITE}${path}</loc>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
