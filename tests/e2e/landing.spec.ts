/**
 * E2E tests for landing page
 */

import { test, expect, Page, BrowserContext } from '@playwright/test';

test.describe('Landing Page', () => {
  test.beforeEach(async ({ page }: { page: Page }) => {
    await page.goto('/');
  });

  test('should have correct page title', async ({ page }: { page: Page }) => {
    await expect(page).toHaveTitle(/EduPlay/);
  });

  test('should display hero section with "Learn Through Play" heading', async ({ page }: { page: Page }) => {
    const heading = page.locator('text=Learn Through Play');
    await expect(heading).toBeVisible();
  });

  test('should have "Explore Games" button visible', async ({ page }: { page: Page }) => {
    const button = page.locator('button:has-text("Explore Games")');
    await expect(button).toBeVisible();
  });

  test('should navigate to /library on "Explore Games" click', async ({ page }: { page: Page }) => {
    const button = page.locator('button:has-text("Explore Games")');
    await button.click();
    await expect(page).toHaveURL(/.*\/library/);
  });

  test('should have "Parent Login" link visible', async ({ page }: { page: Page }) => {
    const link = page.locator('a:has-text("Parent Login")');
    await expect(link).toBeVisible();
  });

  test('should navigate to /login on "Parent Login" click', async ({ page }: { page: Page }) => {
    const link = page.locator('a:has-text("Parent Login")');
    await link.click();
    await expect(page).toHaveURL(/.*\/login/);
  });

  test('should have header section', async ({ page }: { page: Page }) => {
    const header = page.locator('header');
    await expect(header).toBeVisible();
  });

  test('should have footer section', async ({ page }: { page: Page }) => {
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
  });

  test('should load all assets without errors', async ({ page }: { page: Page }) => {
    let hasErrors = false;

    page.on('console', (msg: any) => {
      if (msg.type() === 'error') {
        hasErrors = true;
      }
    });

    page.on('pageerror', () => {
      hasErrors = true;
    });

    await page.waitForLoadState('networkidle');
    expect(hasErrors).toBe(false);
  });

  test('should have responsive layout', async ({ context }: { context: BrowserContext }) => {
    const devices = [
      { width: 1920, height: 1080, name: 'Desktop' },
      { width: 768, height: 1024, name: 'Tablet' },
      { width: 375, height: 667, name: 'Mobile' },
    ];

    for (const device of devices) {
      const responsivePage = await context.newPage({
        viewport: { width: device.width, height: device.height },
      });

      await responsivePage.goto('/');
      const heading = responsivePage.locator('text=Learn Through Play');
      await expect(heading).toBeVisible();

      await responsivePage.close();
    }
  });
});
