import { test, expect } from '@playwright/test';

test.describe('Collection expansion', () => {
  test('collections index shows five collections', async ({ page }) => {
    await page.goto('/collections');
    await expect(page.locator('h1')).toContainText(/Five studies/i);
    for (const name of ['Tailoring', 'Knitwear', 'Outerwear', 'Essentials', 'Evening']) {
      await expect(page.getByText(name, { exact: false }).first()).toBeVisible();
    }
  });

  test('new collection pages render', async ({ page }) => {
    for (const slug of ['essentials', 'evening']) {
      const response = await page.goto(`/collections/${slug}`);
      expect(response?.status()).toBeLessThan(400);
      await expect(page.locator('main')).toBeVisible();
      await expect(page.locator('h1')).toBeVisible();
    }
  });

  test('new collection pages have products', async ({ page }) => {
    await page.goto('/collections/essentials');
    const products = page.locator('a[href^="/products/"]');
    expect(await products.count()).toBeGreaterThan(0);

    await page.goto('/collections/evening');
    const products2 = page.locator('a[href^="/products/"]');
    expect(await products2.count()).toBeGreaterThan(0);
  });

  test('new product detail pages render', async ({ page }) => {
    for (const slug of [
      'the-relaxed-tee',
      'the-day-trouser',
      'the-silk-blend-shirt',
      'the-fluid-trouser',
    ]) {
      const response = await page.goto(`/products/${slug}`);
      expect(response?.status()).toBeLessThan(400);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('main')).toBeVisible();
    }
  });

  test('homepage shows all five collection cards', async ({ page }) => {
    await page.goto('/');
    for (const name of ['Tailoring', 'Knitwear', 'Outerwear', 'Essentials', 'Evening']) {
      await expect(page.locator(`#collections h3:has-text("${name}")`).first()).toBeVisible();
    }
  });
});
