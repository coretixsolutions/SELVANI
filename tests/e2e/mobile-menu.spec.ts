import { test, expect } from '@playwright/test';

test.describe('Mobile navigation', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('opens and closes mobile menu via toggle', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: /Open menu/i });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.getByRole('button', { name: /Close menu/i })).toBeVisible();
    const menu = page.locator('#mobile-menu');
    await expect(menu).not.toHaveAttribute('hidden', '');
    // close via escape
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: /Open menu/i })).toBeVisible();
  });

  test('mobile menu links navigate', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Open menu/i }).click();
    const collectionsLink = page.locator('#mobile-menu a[href="/collections"]').first();
    await expect(collectionsLink).toBeVisible();
    await collectionsLink.click();
    await expect(page).toHaveURL(/\/collections$/);
  });
});
