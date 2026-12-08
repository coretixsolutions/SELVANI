// SÉLVANI — robots.txt endpoint
// Origin derived from Astro.site (PUBLIC_SITE_URL). Falls back to documented
// placeholder until a real domain is configured. See docs/PRODUCTION_CONFIGURATION.md.
export function GET({ site }: { site?: URL }) {
  const SITE = (site ?? new URL('https://selvani.example')).origin;
  const body = `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
