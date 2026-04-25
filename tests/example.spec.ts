import { test, expect } from '@playwright/test';
import { captureFailureScreenshot } from '../src/utils/helpers';

// Capture screenshots on test failure
test.afterEach(async ({ page }, testInfo) => {
  await captureFailureScreenshot(page, testInfo);
});

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev');
  
  // Click the get started link
  await page.getByRole('link', { name: 'Get started' }).click();
  
  // Verify page has loaded
  await expect(page).toHaveURL(/.*intro/);
});

test('heading is visible', async ({ page }) => {
  await page.goto('https://playwright.dev');
  
  // Expect heading to be visible
  const heading = page.getByRole('heading', { name: /Playwright enables fast/i });
  await expect(heading).toBeVisible();
});
