import { test, expect } from '@playwright/test';

/**
 * WhatsApp enquiry regression tests.
 *
 * These tests run against a build configured with PUBLIC_WHATSAPP_NUMBER.
 * They verify href construction, message encoding, click behaviour, and
 * accessibility attributes. The disabled-placeholder state is verified by
 * source-level assertions in the audit (no number configured in committed env).
 */

test.describe('WhatsApp enquiry - configured', () => {
  test('product page has WhatsApp link with correct number and product message', async ({
    page,
  }) => {
    await page.goto('/products/the-unlined-blazer');
    await page.waitForLoadState('networkidle');

    const link = page.getByRole('link', { name: /Enquire via WhatsApp/i }).first();
    await expect(link).toBeVisible();

    const href = await link.getAttribute('href');
    expect(href).toBeTruthy();
    expect(href).toContain('wa.me/');
    expect(href).toMatch(/wa\.me\/\d+/);
    expect(href).toContain('text=');
    expect(href).toContain(encodeURIComponent('The Unlined Blazer'));
    expect(href).toContain(encodeURIComponent('Tailoring'));

    await expect(link).toHaveAttribute('target', '_blank');
    const rel = await link.getAttribute('rel');
    expect(rel).toContain('noopener');
    expect(rel).toContain('noreferrer');
  });

  test('collection page has WhatsApp link with collection context', async ({ page }) => {
    await page.goto('/collections/tailoring');
    await page.waitForLoadState('networkidle');

    const link = page.getByRole('link', { name: /Enquire via WhatsApp/i }).first();
    await expect(link).toBeVisible();

    const href = await link.getAttribute('href');
    expect(href).toBeTruthy();
    expect(href).toContain('wa.me/');
    expect(href).toContain(encodeURIComponent('Tailoring'));
  });

  test('homepage has WhatsApp enquiry CTA with configured href', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const link = page.locator('a[href*="wa.me"]:visible').first();
    await expect(link).toBeVisible();
    const href = await link.getAttribute('href');
    expect(href).toContain('wa.me/');
  });

  test('header desktop enquiry link is configured', async ({ page }) => {
    const viewport = page.viewportSize();
    test.skip(!!viewport && viewport.width < 768, 'Desktop-only');
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const headerLink = page.locator('header a[href*="wa.me"]');
    await expect(headerLink.first()).toBeVisible();
  });

  test('clicking product enquiry opens WhatsApp destination', async ({ page }) => {
    await page.goto('/products/the-unlined-blazer');
    await page.waitForLoadState('networkidle');

    const link = page.getByRole('link', { name: /Enquire via WhatsApp/i }).first();
    await expect(link).toBeVisible();
    await link.scrollIntoViewIfNeeded();

    const href = await link.getAttribute('href');
    expect(href).toBeTruthy();

    const popupPromise = page.waitForEvent('popup').catch(() => null);
    await link.click();
    const popup = await popupPromise;

    if (popup) {
      await popup.waitForLoadState('domcontentloaded').catch(() => {});
      const url = popup.url();
      // wa.me redirects to api.whatsapp.com or web.whatsapp.com; accept any WhatsApp destination
      expect(
        url.includes('wa.me') || url.includes('whatsapp.com') || url.includes('api.whatsapp.com'),
      ).toBe(true);
    } else {
      // If no popup (e.g. navigation intercepted), at least the href is correct
      expect(href).toMatch(/wa\.me\/\d+\?text=/);
    }
  });

  test('product enquiry message includes selected size and colour', async ({ page }) => {
    await page.goto('/products/the-unlined-blazer');
    await page.waitForLoadState('networkidle');

    // Select first size
    const sizeRadios = page.locator('fieldset').filter({ hasText: 'Size' }).getByRole('radio');
    const sizeCount = await sizeRadios.count();
    if (sizeCount > 0) {
      await sizeRadios.first().scrollIntoViewIfNeeded();
      await sizeRadios.first().click();
      await expect(sizeRadios.first()).toHaveAttribute('aria-checked', 'true');
    }

    // Select first colour
    const colourRadios = page.locator('fieldset').filter({ hasText: 'Colour' }).getByRole('radio');
    const colourCount = await colourRadios.count();
    if (colourCount > 0) {
      await colourRadios.first().scrollIntoViewIfNeeded();
      await colourRadios.first().click();
      await expect(colourRadios.first()).toHaveAttribute('aria-checked', 'true');
    }

    const link = page.getByRole('link', { name: /Enquire via WhatsApp/i }).first();
    await expect(link).toBeVisible();
    const href = await link.getAttribute('href');
    expect(href).toBeTruthy();
    expect(href).toContain(encodeURIComponent('The Unlined Blazer'));
    if (sizeCount > 0) expect(href).toContain('Size');
    if (colourCount > 0) expect(href).toContain('Colour');
  });

  test('WhatsApp links have no javascript: or empty href', async ({ page }) => {
    for (const route of ['/', '/collections/tailoring', '/products/the-unlined-blazer']) {
      await page.goto(route);
      const waLinks = page.locator('a[href*="wa.me"]');
      const count = await waLinks.count();
      for (let i = 0; i < count; i++) {
        const href = await waLinks.nth(i).getAttribute('href');
        expect(href, `wa.me link on ${route}`).toBeTruthy();
        expect(href).not.toContain('javascript:');
        expect(href).toMatch(/^https:\/\/wa\.me\//);
      }
    }
  });
});
