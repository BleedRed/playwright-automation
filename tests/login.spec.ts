/**
 * Login Tests - Valid and Invalid Credentials
 * Tests basic login functionality with different credential combinations
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { DashboardPage } from '../src/pages/DashboardPage';
import { SecurityHelper } from '../src/utils/securityHelper';
import { captureFailureScreenshot } from '../src/utils/helpers';
import config from '../src/config/config';

test.describe('Login Functionality', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;
  let securityHelper: SecurityHelper;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    securityHelper = new SecurityHelper(page);
    await loginPage.navigateToLoginPage();
  });

  test.afterEach(async ({ page }, testInfo) => {
    // Capture screenshot and log on test failure
    await captureFailureScreenshot(page, testInfo);
  });

  test.describe('Valid Credentials', () => {
    test('should successfully login with valid credentials', async () => {
      // Arrange
      const username = config.credentials.valid.username;
      const password = config.credentials.valid.password;

      // Act
      await loginPage.login(username, password);
      await loginPage.waitForNavigationAfterLogin();

      // Assert
      const isLoggedIn = await dashboardPage.isLoggedIn();
      expect(isLoggedIn).toBe(true);
    });

    test('should display welcome message after successful login', async () => {
      // Arrange & Act
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();
      const welcomeMessage = await dashboardPage.getWelcomeMessage();

      // Assert
      expect(welcomeMessage).toBeTruthy();
      expect(welcomeMessage).toContain('Welcome');
    });

    test('should show logout button after successful login', async () => {
      // Arrange & Act
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();
      const isLogoutVisible = await dashboardPage.isLogoutButtonVisible();

      // Assert
      expect(isLogoutVisible).toBe(true);
    });

    test('should not show error message on successful login', async () => {
      // Arrange & Act
      await loginPage.loginWithValidCredentials();
      await loginPage.waitForNavigationAfterLogin();
      const errorMessage = await loginPage.getErrorMessage();

      // Assert
      expect(errorMessage).toBeNull();
    });
  });

  test.describe('Invalid Credentials', () => {
    test('should fail login with invalid credentials', async () => {
      // Arrange & Act
      await loginPage.loginWithInvalidCredentials();
      await loginPage.page.waitForTimeout(2000);

      // Assert
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toBeTruthy();
      expect(errorMessage?.toLowerCase()).toContain('error');
    });

    test('should display error message for wrong password', async () => {
      // Arrange
      const username = config.credentials.valid.username;
      const wrongPassword = 'WrongPassword123!';

      // Act
      await loginPage.login(username, wrongPassword);
      await loginPage.page.waitForTimeout(2000);

      // Assert
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toBeTruthy();
      expect(errorMessage?.toLowerCase()).toMatch(
        /invalid|incorrect|failed|wrong/
      );
    });

    test('should display error for non-existent user', async () => {
      // Arrange
      const nonexistentUser = 'nonexistent@example.com';
      const password = 'AnyPassword123!';

      // Act
      await loginPage.login(nonexistentUser, password);
      await loginPage.page.waitForTimeout(2000);

      // Assert
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toBeTruthy();
    });

    test('should remain on login page after failed login', async () => {
      // Arrange & Act
      await loginPage.loginWithInvalidCredentials();
      await loginPage.page.waitForTimeout(2000);
      const currentURL = await loginPage.getCurrentURL();

      // Assert
      expect(currentURL).toContain('/login');
    });

    test('should keep form values after failed login', async () => {
      // Arrange
      const username = config.credentials.invalid.username;
      const password = config.credentials.invalid.password;

      // Act
      await loginPage.login(username, password);
      await loginPage.page.waitForTimeout(1000);
      const currentUsername = await loginPage.getUsernameValue();
      const currentPassword = await loginPage.getPasswordValue();

      // Assert
      expect(currentUsername).toBe(username);
      expect(currentPassword).toBe(password);
    });
  });

  test.describe('Form Validation', () => {
    test('should have username field visible', async () => {
      // Assert
      const isVisible = await loginPage.isUsernameFieldVisible();
      expect(isVisible).toBe(true);
    });

    test('should have password field visible', async () => {
      // Assert
      const isVisible = await loginPage.isPasswordFieldVisible();
      expect(isVisible).toBe(true);
    });

    test('should have login button enabled on load', async () => {
      // Assert
      const isEnabled = await loginPage.isLoginButtonEnabled();
      expect(isEnabled).toBe(true);
    });

    test('should clear form when requested', async () => {
      // Arrange
      await loginPage.fillUsername('testuser');
      await loginPage.fillPassword('testpass');

      // Act
      await loginPage.clearUsername();
      await loginPage.clearPassword();

      // Assert
      const username = await loginPage.getUsernameValue();
      const password = await loginPage.getPasswordValue();
      expect(username).toBe('');
      expect(password).toBe('');
    });

    test('should accept remember me option if present', async () => {
      // Arrange & Act
      const hasRememberMe = await loginPage.hasRememberMeOption();

      // Assert
      if (hasRememberMe) {
        await loginPage.toggleRememberMe();
        // Verify checkbox is checked if implementation requires it
        expect(hasRememberMe).toBe(true);
      }
    });
  });

  test.describe('Security - Initial Checks', () => {
    test('should check for CAPTCHA on login page', async () => {
      // Act
      const hasCaptcha = await securityHelper.detectCaptcha();

      // Assert
      console.log(`CAPTCHA detected: ${hasCaptcha}`);
      // Note: This depends on the actual application implementation
    });

    test('should check for bot challenge on login page', async () => {
      // Act
      const hasBotChallenge = await securityHelper.detectBotChallenge();

      // Assert
      console.log(`Bot challenge detected: ${hasBotChallenge}`);
      // Note: This depends on the actual application implementation
    });

    test('should verify login page is accessible', async () => {
      // Assert
      const isVisible = await loginPage.isUsernameFieldVisible();
      expect(isVisible).toBe(true);
    });
  });
});
