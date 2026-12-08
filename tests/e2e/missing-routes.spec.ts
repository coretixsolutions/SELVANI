import { test, expect } from '@playwright/test';

test.describe('Missing routes', () => {
  test('unknown product route does not crash the server', async ({ page }) => {
    const response = await page.goto('/products/does-not-exist');
    // Astro static: may return 404 or a fallback; ensure not a 5xx and page renders something
    expect(response?.status() ?? 0).toBeLessThan(500);
    await expect(page.locator('body')).toBeVisible();
  });

  test('unknown collection route does not crash the server', async ({ page }) => {
    const response = await page.goto('/collections/does-not-exist');
    expect(response?.status() ?? 0).toBeLessThan(500);
    await expect(page.locator('body')).toBeVisible();
  });
});
