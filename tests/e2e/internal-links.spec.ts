import { test, expect } from '@playwright/test';

const pagesToCheck = [
  '/',
  '/collections',
  '/collections/tailoring',
  '/products/the-unlined-blazer',
];

test.describe('Internal links', () => {
  for (const p of pagesToCheck) {
    test(`no broken internal links on ${p}`, async ({ page, request }) => {
      await page.goto(p);
      const hrefs = await page
        .locator('a[href^="/"]')
        .evaluateAll((els) =>
          Array.from(new Set(els.map((e) => (e as HTMLAnchorElement).getAttribute('href') || ''))),
        );
      for (const href of hrefs) {
        if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:'))
          continue;
        const path = href.split('#')[0];
        const res = await request.get(path);
        expect(res.status(), `${path} from ${p}`).toBeLessThan(400);
      }
    });
  }
});
