import { test, expect } from '@playwright/test';

test.describe('Reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('homepage renders content without motion-ready class', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const hasMotionReady = await page.evaluate(() =>
      document.documentElement.classList.contains('motion-ready'),
    );
    expect(hasMotionReady).toBe(false);
    // Content still visible
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('h1, [data-hero-line]').first()).toBeVisible();
  });
});
