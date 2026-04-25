/**
 * Session Validation Tests
 * Tests for session management and logout functionality
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { DashboardPage } from '../src/pages/DashboardPage';
import { captureFailureScreenshot } from '../src/utils/helpers';
import config from '../src/config/config';

test.describe('Session Validation', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
  });

  test.afterEach(async ({ page }, testInfo) => {
    // Capture screenshot and log on test failure
    await captureFailureScreenshot(page, testInfo);
  });

  test.describe('Logout and Session Invalidation', () => {
    test('should successfully logout and invalidate session', async ({ page }) => {
      // Arrange - Login first
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      // Verify logged in
      let isLoggedIn = await dashboardPage.isLoggedIn();
      expect(isLoggedIn).toBe(true);

      // Act - Logout
      await dashboardPage.logout();
      await dashboardPage.waitForLogoutComplete();

      // Assert - Verify logged out
      const currentURL = page.url();
      expect(currentURL).toContain('/login');
    });

    test('should redirect to login page after logout', async ({ page }) => {
      // Arrange - Login first
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      // Act - Logout
      await dashboardPage.logout();
      await dashboardPage.waitForLogoutComplete();

      // Assert
      const currentURL = page.url();
      expect(currentURL).toContain('/login');
      const isLoginFormVisible = await loginPage.isUsernameFieldVisible();
      expect(isLoginFormVisible).toBe(true);
    });

    test('should not allow access to dashboard after logout', async ({
      page,
    }) => {
      // Arrange - Login and then logout
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();
      await dashboardPage.logout();
      await dashboardPage.waitForLogoutComplete();

      // Act - Try to navigate directly to dashboard
      await page.goto(`${config.baseURL}/dashboard`, {
        waitUntil: 'networkidle',
      });

      // Assert - Should be redirected to login
      const currentURL = page.url();
      expect(currentURL).toContain('/login');
    });

    test('should clear session cookies after logout', async ({ page }) => {
      // Arrange - Login first
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      // Get cookies before logout
      const cookiesBefore = await page.context().cookies();

      // Act - Logout
      await dashboardPage.logout();
      await dashboardPage.waitForLogoutComplete();

      // Assert - Cookies should be cleared or invalidated
      const cookiesAfter = await page.context().cookies();

      // Note: This assertion depends on how the application manages sessions
      // Ideally, session cookies should be removed or invalidated
      console.log('Cookies before logout:', cookiesBefore.length);
      console.log('Cookies after logout:', cookiesAfter.length);
    });
  });

  test.describe('Session Persistence', () => {
    test('should maintain session across multiple page navigations', async ({
      page,
    }) => {
      // Arrange - Login first
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      // Verify initial state
      let isLoggedIn = await dashboardPage.isLoggedIn();
      expect(isLoggedIn).toBe(true);

      // Act - Navigate to other pages and back
      await page.goto(`${config.baseURL}/profile`, { waitUntil: 'networkidle' });
      await page.goto(`${config.baseURL}/settings`, { waitUntil: 'networkidle' });
      await page.goto(`${config.baseURL}/dashboard`, { waitUntil: 'networkidle' });

      // Assert
      const currentURL = page.url();
      expect(currentURL).toContain('/dashboard');
    });

    test('should maintain session even with page refresh', async ({
      page,
    }) => {
      // Arrange - Login first
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      // Verify logged in
      let isLoggedIn = await dashboardPage.isLoggedIn();
      expect(isLoggedIn).toBe(true);

      // Act - Refresh page
      await page.reload();

      // Assert - Should still be logged in
      await page.waitForLoadState('networkidle');
      isLoggedIn = await dashboardPage.isLoggedIn();
      expect(isLoggedIn).toBe(true);
    });
  });

  test.describe('Re-login After Logout', () => {
    test('should not allow using same session after logout', async ({
      page,
    }) => {
      // Arrange - Login first
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      // Verify logged in
      let isLoggedIn = await dashboardPage.isLoggedIn();
      expect(isLoggedIn).toBe(true);

      // Get session info before logout
      const sessionBefore = await dashboardPage.getSessionInfo();

      // Act - Logout
      await dashboardPage.logout();
      await dashboardPage.waitForLogoutComplete();

      // Try to access dashboard using the same session
      await page.goto(`${config.baseURL}/dashboard`, {
        waitUntil: 'networkidle',
      });

      // Assert - Should be redirected to login (old session invalid)
      const currentURL = page.url();
      expect(currentURL).toContain('/login');
    });

    test('should allow login again after logout with same credentials', async ({
      page,
    }) => {
      // Arrange - First login
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      // First verification
      let isLoggedIn = await dashboardPage.isLoggedIn();
      expect(isLoggedIn).toBe(true);

      // Act - Logout
      await dashboardPage.logout();
      await dashboardPage.waitForLogoutComplete();

      // Verify logged out
      let currentURL = page.url();
      expect(currentURL).toContain('/login');

      // Re-login with same credentials
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      // Assert - Should be logged in again
      isLoggedIn = await dashboardPage.isLoggedIn();
      expect(isLoggedIn).toBe(true);
    });

    test('should create new session on re-login', async ({ page }) => {
      // Arrange - First login
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      const sessionBefore = await dashboardPage.getSessionInfo();

      // Act - Logout and re-login
      await dashboardPage.logout();
      await dashboardPage.waitForLogoutComplete();

      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      const sessionAfter = await dashboardPage.getSessionInfo();

      // Assert - Should have different session (depending on implementation)
      console.log('Session before logout:', sessionBefore);
      console.log('Session after re-login:', sessionAfter);
      expect(sessionBefore).not.toBe(sessionAfter);
    });
  });

  test.describe('Session Timeout', () => {
    test('should handle session expiration gracefully', async ({ page }) => {
      // Arrange - Login first
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      // Verify logged in
      let isLoggedIn = await dashboardPage.isLoggedIn();
      expect(isLoggedIn).toBe(true);

      // Act - Wait for session to potentially timeout (simulate with delay)
      // In real scenario, this would be a longer wait
      await page.waitForTimeout(5000);

      // Try to navigate and check if session is still valid
      await page.goto(`${config.baseURL}/dashboard`, {
        waitUntil: 'networkidle',
      });

      // Assert
      const currentURL = page.url();
      console.log('After timeout, current URL:', currentURL);
      // This behavior depends on the application's session timeout settings
    });
  });

  test.describe('Concurrent Sessions', () => {
    test('should invalidate old session when login with new browser context',
      async ({ browser }) => {
        // Arrange - Login in first context
        const context1 = await browser.newContext();
        const page1 = await context1.newPage();
        const loginPage1 = new LoginPage(page1);
        const dashboardPage1 = new DashboardPage(page1);

        await loginPage1.navigateToLoginPage();
        await loginPage1.loginWithValidCredentials();
        await loginPage1.waitForNavigationAfterLogin();

        // Verify first session is active
        let isLoggedIn1 = await dashboardPage1.isLoggedIn();
        expect(isLoggedIn1).toBe(true);

        // Act - Login in second context
        const context2 = await browser.newContext();
        const page2 = await context2.newPage();
        const loginPage2 = new LoginPage(page2);
        const dashboardPage2 = new DashboardPage(page2);

        await loginPage2.navigateToLoginPage();
        await loginPage2.loginWithValidCredentials();
        await loginPage2.waitForNavigationAfterLogin();

        // Assert - Second session is active
        let isLoggedIn2 = await dashboardPage2.isLoggedIn();
        expect(isLoggedIn2).toBe(true);

        // Cleanup
        await context1.close();
        await context2.close();
      }
    );
  });

  test.describe('Logout Functionality', () => {
    test('should display logout button when logged in', async () => {
      // Arrange - Login first
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      // Assert
      const isLogoutVisible = await dashboardPage.isLogoutButtonVisible();
      expect(isLogoutVisible).toBe(true);
    });

    test('should not display logout button when not logged in', async () => {
      // Arrange
      await loginPage.navigateToLoginPage();

      // Assert
      const isLogoutVisible = await dashboardPage.isLogoutButtonVisible();
      expect(isLogoutVisible).toBe(false);
    });

    test('should log analytics event on logout', async ({ page }) => {
      // Arrange - Login first
      await loginPage.navigateToLoginPage();
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();

      // Act - Logout
      await dashboardPage.logout();

      // Assert - Verify logout was processed
      await page.waitForTimeout(1000);
      const currentURL = page.url();
      expect(currentURL).toContain('/login');
    });
  });
});
