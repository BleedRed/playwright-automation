/**
 * Dashboard Page Object
 * Contains all dashboard-related page elements and actions
 */

import { Page, Locator } from '@playwright/test';
import config from '../config/config';

export class DashboardPage {
  readonly page: Page;
  readonly welcomeMessage: Locator;
  readonly logoutButton: Locator;
  readonly userProfileMenu: Locator;
  readonly dashboardContent: Locator;
  readonly sessionInfo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeMessage = page.locator('text*="Welcome", h1, h2, text*="Congratulations"');
    this.logoutButton = page.locator(
      'a:has-text("Log out"), button:has-text("Logout"), button:has-text("Sign Out"), [data-testid="logout"]'
    );
    this.userProfileMenu = page.locator('[data-testid="user-menu"], .user-menu, [class*="profile"]');
    this.dashboardContent = page.locator('[class*="dashboard"], [role="main"], article');
    this.sessionInfo = page.locator('[data-testid="session"], [class*="session"]');
  }

  /**
   * Navigate to dashboard page
   */
  async navigateToDashboard(): Promise<void> {
    await this.page.goto(`${config.baseURL}/dashboard`);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Wait for dashboard to load
   */
  async waitForDashboardLoad(): Promise<void> {
    try {
      await this.page.waitForLoadState('networkidle');
      // Wait for either dashboard content or logged-in successfully page
      await Promise.race([
        this.dashboardContent.waitFor({ state: 'visible', timeout: 5000 }),
        this.page.waitForURL(/logged-in-successfully|dashboard/, { timeout: 5000 }),
      ]).catch(() => {
        // Continue even if wait fails - page might already be loaded
      });
    } catch {
      // Continue if timeout
    }
  }

  /**
   * Check if user is logged in by verifying dashboard is accessible
   */
  async isLoggedIn(): Promise<boolean> {
    try {
      // Check if we're on a logged-in page URL
      const url = this.page.url();
      if (url.includes('logged-in-successfully') || url.includes('dashboard')) {
        // Verify the page has loaded
        await this.page.waitForLoadState('networkidle');
        return true;
      }
      
      // Alternative check: look for welcome message or logout button
      await this.waitForDashboardLoad();
      return await this.dashboardContent.isVisible();
    } catch {
      return false;
    }
  }

  /**
   * Get welcome message text
   */
  async getWelcomeMessage(): Promise<string | null> {
    try {
      await this.welcomeMessage.waitFor({ state: 'visible', timeout: 5000 });
      return await this.welcomeMessage.textContent();
    } catch {
      return null;
    }
  }

  /**
   * Check if logout button is visible
   */
  async isLogoutButtonVisible(): Promise<boolean> {
    return await this.logoutButton.isVisible();
  }

  /**
   * Perform logout
   */
  async logout(): Promise<void> {
    try {
      // Try using getByRole for better compatibility
      await this.page.getByRole('link', { name: 'Log out' }).click();
    } catch {
      // Fallback to locator method
      await this.logoutButton.click();
    }
  }

  /**
   * Get current session ID if available
   */
  async getSessionInfo(): Promise<string | null> {
    try {
      return await this.sessionInfo.textContent();
    } catch {
      return null;
    }
  }

  /**
   * Check if session is active by checking page content
   */
  async isSessionActive(): Promise<boolean> {
    try {
      await this.page.waitForLoadState('networkidle');
      const isVisible = await this.dashboardContent.isVisible();
      return isVisible;
    } catch {
      return false;
    }
  }

  /**
   * Get current URL
   */
  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  /**
   * Wait for logout to complete
   */
  async waitForLogoutComplete(timeout: number = 10000): Promise<void> {
    try {
      await this.page.waitForURL(/login|\//, { timeout });
    } catch {
      // Navigation might not occur as expected
    }
  }

  /**
   * Check if page content is displayed
   */
  async isPageContentDisplayed(): Promise<boolean> {
    try {
      return await this.dashboardContent.isVisible();
    } catch {
      return false;
    }
  }
}

export default DashboardPage;
