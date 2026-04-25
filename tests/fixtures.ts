import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { DashboardPage } from '../src/pages/DashboardPage';
import { SecurityHelper } from '../src/utils/securityHelper';

/**
 * Define test fixtures for common setup/teardown scenarios
 */
type TestFixtures = {
  authenticatedPage: Page;
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  securityHelper: SecurityHelper;
};

/**
 * Extend base test with custom fixtures
 */
export const test = base.extend<TestFixtures>({
  /**
   * Fixture: authenticatedPage
   * Automatically logs in before each test and logs out after
   */
  authenticatedPage: async ({ page }, use) => {
    // Setup: Navigate to login and perform authentication
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.loginWithValidCredentials();
    
    // Wait for login to complete
    try {
      await page.waitForURL(/dashboard|home/, { timeout: 10000 });
    } catch {
      console.warn('Navigation after login might not have occurred as expected');
    }

    // Use the authenticated page in tests
    await use(page);

    // Cleanup: logout after test
    try {
      const dashboardPage = new DashboardPage(page);
      if (await dashboardPage.isLogoutButtonVisible()) {
        await dashboardPage.logout();
      }
    } catch (error) {
      console.log('Logout during cleanup failed or not needed:', error);
    }
  },

  /**
   * Fixture: loginPage
   * Provides an initialized LoginPage instance
   */
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await use(loginPage);
  },

  /**
   * Fixture: dashboardPage
   * Provides an initialized DashboardPage instance
   */
  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  /**
   * Fixture: securityHelper
   * Provides an initialized SecurityHelper instance for security testing
   */
  securityHelper: async ({ page }, use) => {
    const securityHelper = new SecurityHelper(page);
    await use(securityHelper);
  },
});

export { expect } from '@playwright/test';
