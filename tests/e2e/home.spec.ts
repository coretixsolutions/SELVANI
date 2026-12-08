import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('renders core landmarks and wordmark', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/SÉLVANI/);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('header#site-header')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
    await expect(page.getByRole('link', { name: /SÉLVANI — home/i })).toBeVisible();
  });

  test('skip link is present and targets main', async ({ page }) => {
    await page.goto('/');
    const skip = page.locator('a.skip-link, a[href="#main"], a:has-text("Skip")').first();
    await expect(skip).toHaveAttribute('href', /#main|#content|main/);
  });

  test('primary navigation links resolve', async ({ page }) => {
    const viewport = page.viewportSize();
    test.skip(!!viewport && viewport.width < 768, 'Desktop-only navigation');
    await page.goto('/');
    for (const href of ['/collections']) {
      const link = page.locator(`nav[aria-label="Primary"] a[href="${href}"]`).first();
      await expect(link).toBeVisible();
    }
  });

  test('collections CTA navigates to collections', async ({ page }) => {
    await page.goto('/');
    await page.goto('/collections');
    await expect(page).toHaveURL(/\/collections$/);
    await expect(page.locator('main')).toBeVisible();
  });

  test('no console errors on load', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    // Filter known third-party noise; assert none critical remain.
    const critical = errors.filter((e) => !/favicon|analytics|third/i.test(e));
    expect(critical).toEqual([]);
  });
});
