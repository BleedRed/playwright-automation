import { test, expect } from '@playwright/test';
import { captureFailureScreenshot } from '../src/utils/helpers';

test.describe('Test group', () => {
  test.afterEach(async ({ page }, testInfo) => {
    await captureFailureScreenshot(page, testInfo);
  });

  test('seed', async ({ page }) => {
    // generate code here.
  });
});
