import { test, expect } from '@playwright/test';

test.describe('Collections navigation', () => {
  test('collections index renders', async ({ page }) => {
    await page.goto('/collections');
    await expect(page).toHaveURL(/\/collections$/);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('h1, h2').first()).toBeVisible();
  });

  test('can open a collection page', async ({ page }) => {
    await page.goto('/collections');
    const firstCollectionLink = page.locator('a[href^="/collections/"]').first();
    await expect(firstCollectionLink).toBeVisible();
    await firstCollectionLink.click();
    await expect(page).toHaveURL(/\/collections\/[a-z-]+$/);
    await expect(page.locator('main')).toBeVisible();
  });

  test('can navigate to a product from a collection', async ({ page }) => {
    await page.goto('/collections/tailoring');
    await expect(page.locator('main')).toBeVisible();
    const productLink = page.locator('a[href^="/products/"]').first();
    await expect(productLink).toBeVisible();
    await productLink.click();
    await expect(page).toHaveURL(/\/products\/[a-z-]+$/);
    await expect(page.locator('main')).toBeVisible();
  });
});

test.describe('Product detail', () => {
  test('renders product enquiry section (pending state when no WhatsApp number)', async ({
    page,
  }) => {
    await page.goto('/products/the-unlined-blazer');
    await expect(page.locator('main')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // Enquiry CTA is present (either enabled link or disabled span in pending state)
    const enabled = page.getByRole('link', { name: /Enquire via WhatsApp/i });
    const disabled = page.locator('span[aria-disabled="true"][aria-label*="WhatsApp"]').first();
    const enabledCount = await enabled.count();
    const disabledCount = await disabled.count();
    expect(enabledCount + disabledCount).toBeGreaterThan(0);
  });

  test('selection controls are keyboard operable when present', async ({ page }) => {
    await page.goto('/products/the-unlined-blazer');
    const radios = page.getByRole('radio');
    const count = await radios.count();
    if (count > 0) {
      await radios.first().scrollIntoViewIfNeeded();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      await radios.first().focus();
      await expect(radios.first()).toBeFocused();
      await page.keyboard.press('Space');
      await expect(radios.first()).toHaveAttribute('aria-checked', 'true');
    }
  });
});
