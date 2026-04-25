import { Page } from '@playwright/test';
import { TestInfo } from '@playwright/test';
import fs from 'fs';
import path from 'path';

/**
 * Wait for element to be visible
 */
export async function waitForElement(page: Page, selector: string, timeout = 5000) {
  return await page.waitForSelector(selector, { timeout });
}

/**
 * Click element and wait for navigation
 */
export async function clickAndWaitForNavigation(page: Page, selector: string) {
  await Promise.all([
    page.waitForNavigation(),
    page.click(selector),
  ]);
}

/**
 * Fill input field after waiting for visibility
 */
export async function fillInput(page: Page, selector: string, text: string) {
  await waitForElement(page, selector);
  await page.fill(selector, text);
}

/**
 * Get text content of element
 */
export async function getElementText(page: Page, selector: string): Promise<string> {
  await waitForElement(page, selector);
  return await page.textContent(selector) || '';
}

/**
 * Check if element is visible
 */
export async function isElementVisible(page: Page, selector: string): Promise<boolean> {
  try {
    const element = await page.$(selector);
    return element !== null && await element.isVisible();
  } catch {
    return false;
  }
}

/**
 * Wait for multiple elements to be visible
 */
export async function waitForElements(page: Page, selector: string, count: number) {
  await page.waitForFunction(
    () => {
      return document.querySelectorAll(selector).length >= count;
    },
    { timeout: 5000 }
  );
}

/**
 * Extract table data
 */
export async function extractTableData(page: Page, tableSelector: string) {
  return await page.evaluate((selector: string) => {
    const table = document.querySelector(selector);
    if (!table) return [];
    
    const rows = Array.from(table.querySelectorAll('tbody tr'));
    return rows.map(row => {
      const cells = Array.from(row.querySelectorAll('td'));
      return cells.map(cell => cell.textContent?.trim() || '');
    });
  }, tableSelector);
}

/**
 * Capture screenshot and log failure details on test failure
 * Utility method for consistent failure handling across all tests
 * Captures screenshots, traces, and detailed failure logs
 */
export async function captureFailureScreenshot(
  page: Page,
  testInfo: TestInfo
): Promise<void> {
  if (testInfo.status !== 'passed') {
    const failureReason = testInfo.error?.message || 'Unknown failure';
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const screenshotName = `failure-${testInfo.title}-${timestamp}.png`;
    const traceName = `failure-${testInfo.title}-${timestamp}.zip`;
    const screenshotPath = path.join('test-results', screenshotName);
    const tracePath = path.join('test-results', traceName);

    try {
      // Ensure test-results directory exists
      if (!fs.existsSync('test-results')) {
        fs.mkdirSync('test-results', { recursive: true });
      }

      // Capture screenshot
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`\n❌ TEST FAILED: ${testInfo.title}`);
      console.log(`📸 Screenshot saved: ${screenshotPath}`);
      console.log(`📋 Failure Reason: ${failureReason}`);
      console.log(`🔗 Current URL: ${page.url()}`);
      console.log(`⏱️ Duration: ${testInfo.duration}ms`);

      // Add screenshot to test report
      testInfo.attachments.push({
        name: screenshotName,
        path: screenshotPath,
        contentType: 'image/png',
      });

      // Try to capture trace if available (requires trace enabled in config)
      try {
        const context = page.context();
        if (context && typeof (context as any).tracing !== 'undefined') {
          await (context as any).tracing.stop({ path: tracePath });
          console.log(`📊 Trace saved: ${tracePath}`);
          testInfo.attachments.push({
            name: traceName,
            path: tracePath,
            contentType: 'application/zip',
          });
        }
      } catch (traceError) {
        // Trace capture is optional - don't fail if not available
        console.warn('Trace capture not available or failed');
      }
    } catch (error) {
      console.error('Failed to capture failure artifacts:', error);
    }
  }
}
