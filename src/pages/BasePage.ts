import { Page } from "@playwright/test";


/**
 * BasePage - Base class for all page objects
 * Provides common methods for element interactions and page navigation
 */
export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get the current URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Get the page title
   */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Wait for navigation
   */
  async waitForNavigation(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector: string, timeout: number = 10000): Promise<void> {
    await this.page.waitForSelector(selector, { timeout });
  }

  /**
   * Click on an element
   */
  async clickElement(selector: string): Promise<void> {
    await this.page.click(selector);
  }

  /**
   * Fill input field
   */
  async fillInput(selector: string, text: string): Promise<void> {
    await this.page.fill(selector, text);
  }

  /**
   * Clear input field
   */
  async clearInput(selector: string): Promise<void> {
    await this.page.fill(selector, '');
  }

  /**
   * Get input value
   */
  async getInputValue(selector: string): Promise<string | null> {
    return await this.page.inputValue(selector);
  }

  /**
   * Get element text content
   */
  async getText(selector: string): Promise<string | null> {
    return await this.page.textContent(selector);
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(selector: string): Promise<boolean> {
    try {
      return await this.page.isVisible(selector);
    } catch {
      return false;
    }
  }

  /**
   * Check if element is enabled
   */
  async isElementEnabled(selector: string): Promise<boolean> {
    try {
      return await this.page.isEnabled(selector);
    } catch {
      return false;
    }
  }

  /**
   * Check if element exists
   */
  async isElementPresent(selector: string): Promise<boolean> {
    return (await this.page.$(selector)) !== null;
  }

  /**
   * Take a screenshot
   */
  async takeScreenshot(filename: string): Promise<void> {
    await this.page.screenshot({ path: `./screenshots/${filename}.png` });
  }

  /**
   * Close the page
   */
  async close(): Promise<void> {
    await this.page.close();
  }

  /**
   * Wait for a specific time
   */
  async waitForTime(milliseconds: number): Promise<void> {
    await this.page.waitForTimeout(milliseconds);
  }

  /**
   * Get all text content from page
   */
  async getPageContent(): Promise<string | null> {
    return await this.page.textContent('body');
  }

  /**
   * Check if page contains text
   */
  async pageContainsText(text: string): Promise<boolean> {
    return !!(await this.page.getByText(text).first());
  }

  /**
   * Get element attribute value
   */
  async getAttributeValue(selector: string, attribute: string): Promise<string | null> {
    return await this.page.getAttribute(selector, attribute);
  }

  /**
   * Press keyboard key
   */
  async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  /**
   * Type text using keyboard
   */
  async typeText(text: string): Promise<void> {
    await this.page.keyboard.type(text);
  }
}
