/**
 * Security Validation Tests
 * Tests for XSS, HTML injection, special characters, long input, and malformed input
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { SecurityHelper } from '../src/utils/securityHelper';
import { captureFailureScreenshot } from '../src/utils/helpers';
import config from '../src/config/config';

test.describe('Security Validations', () => {
  let loginPage: LoginPage;
  let securityHelper: SecurityHelper;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    securityHelper = new SecurityHelper(page);
    await loginPage.navigateToLoginPage();
  });

  test.afterEach(async ({ page }, testInfo) => {
    // Capture screenshot and log on test failure
    await captureFailureScreenshot(page, testInfo);
  });

  test.describe('Script Injection Attempts', () => {
    config.securityTestData.scriptInjection.forEach((payload, index) => {
      test(`should prevent script injection in username field - payload ${index + 1}`, async () => {
        // Arrange & Act
        await loginPage.fillUsername(payload);
        await loginPage.fillPassword(config.credentials.valid.password);
        await loginPage.clickLoginButton();
        await loginPage.waitForTime(2000);

        // Assert
        // Check that script was not executed (page is still intact)
        const isPageIntact = await loginPage.isUsernameFieldVisible();
        expect(isPageIntact).toBe(true);

        // Verify error message appears
        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toBeTruthy();
      });

      test(`should prevent script injection in password field - payload ${index + 1}`, async () => {
        // Arrange & Act
        await loginPage.fillUsername(config.credentials.valid.username);
        await loginPage.fillPassword(payload);
        await loginPage.clickLoginButton();
        await loginPage.waitForTime(2000);

        // Assert
        const isPageIntact = await loginPage.isUsernameFieldVisible();
        expect(isPageIntact).toBe(true);

        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toBeTruthy();
      });
    });
  });

  test.describe('HTML Injection Attempts', () => {
    config.securityTestData.htmlInjection.forEach((payload, index) => {
      test(`should prevent HTML injection in username field - payload ${index + 1}`, async () => {
        // Arrange & Act
        await loginPage.fillUsername(payload);
        await loginPage.fillPassword(config.credentials.valid.password);
        await loginPage.clickLoginButton();
        await loginPage.waitForTime(2000);

        // Assert
        const isPageIntact = await loginPage.isUsernameFieldVisible();
        expect(isPageIntact).toBe(true);

        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toBeTruthy();
      });

      test(`should prevent HTML injection in password field - payload ${index + 1}`, async () => {
        // Arrange & Act
        await loginPage.fillUsername(config.credentials.valid.username);
        await loginPage.fillPassword(payload);
        await loginPage.clickLoginButton();
        await loginPage.waitForTime(2000);

        // Assert
        const isPageIntact = await loginPage.isUsernameFieldVisible();
        expect(isPageIntact).toBe(true);

        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toBeTruthy();
      });
    });
  });

  test.describe('Special Characters Input', () => {
    config.securityTestData.specialCharacters.forEach((payload, index) => {
      test(`should handle special characters in username - payload ${index + 1}`, async () => {
        // Arrange & Act
        await loginPage.fillUsername(payload);
        await loginPage.fillPassword(config.credentials.valid.password);
        const submittedUsername = await loginPage.getUsernameValue();

        // Assert
        expect(submittedUsername).toBe(payload);
        expect(await loginPage.isLoginButtonEnabled()).toBe(true);
      });

      test(`should handle special characters in password - payload ${index + 1}`, async () => {
        // Arrange & Act
        await loginPage.fillUsername(config.credentials.valid.username);
        await loginPage.fillPassword(payload);
        const submittedPassword = await loginPage.getPasswordValue();

        // Assert
        expect(submittedPassword).toBe(payload);
        expect(await loginPage.isLoginButtonEnabled()).toBe(true);
      });
    });
  });

  test.describe('Excessively Long Input', () => {
    test('should handle excessively long username (10000 characters)', async () => {
      // Arrange
      const longInput = config.securityTestData.excessivelyLongInput;

      // Act
      await loginPage.fillUsername(longInput);
      const submittedUsername = await loginPage.getUsernameValue();

      // Assert
      // Either form should accept and limit it, or handle it gracefully
      expect(submittedUsername).toBeTruthy();
      expect(await loginPage.isUsernameFieldVisible()).toBe(true);
    });

    test('should handle excessively long password (10000 characters)', async () => {
      // Arrange
      const longInput = config.securityTestData.excessivelyLongInput;

      // Act
      await loginPage.fillPassword(longInput);
      const submittedPassword = await loginPage.getPasswordValue();

      // Assert
      expect(submittedPassword).toBeTruthy();
      expect(await loginPage.isPasswordFieldVisible()).toBe(true);
    });

    test('should submit form with long input without crashing', async () => {
      // Arrange
      const longUsername = config.securityTestData.excessivelyLongInput;
      const longPassword = config.securityTestData.excessivelyLongInput;

      // Act
      await loginPage.fillUsername(longUsername);
      await loginPage.fillPassword(longPassword);
      await loginPage.clickLoginButton();
      await loginPage.waitForTimeout(3000);

      // Assert
      const isPageStillResponsive = await loginPage.isUsernameFieldVisible();
      expect(isPageStillResponsive).toBe(true);
    });
  });

  test.describe('Malformed Input', () => {
    config.securityTestData.malformedInput.forEach((payload, index) => {
      test(`should handle malformed input in username - payload ${index + 1}`, async () => {
        // Arrange & Act
        await loginPage.fillUsername(payload);
        await loginPage.fillPassword(config.credentials.valid.password);
        await loginPage.clickLoginButton();
        await loginPage.waitForTimeout(2000);

        // Assert
        const isPageIntact = await loginPage.isUsernameFieldVisible();
        expect(isPageIntact).toBe(true);
      });

      test(`should handle malformed input in password - payload ${index + 1}`, async () => {
        // Arrange & Act
        await loginPage.fillUsername(config.credentials.valid.username);
        await loginPage.fillPassword(payload);
        await loginPage.clickLoginButton();
        await loginPage.waitForTimeout(2000);

        // Assert
        const isPageIntact = await loginPage.isUsernameFieldVisible();
        expect(isPageIntact).toBe(true);
      });
    });
  });

  test.describe('SQL Injection Attempts', () => {
    const sqlInjectionPayloads = [
      '\' OR \'1\'=\'1',
      '\' OR 1=1--',
      'admin\'--',
      '\' UNION SELECT * FROM users--',
      '\'; DROP TABLE users;--',
    ];

    sqlInjectionPayloads.forEach((payload, index) => {
      test(`should prevent SQL injection attempt in username - payload ${index + 1}`, async () => {
        // Arrange & Act
        await loginPage.fillUsername(payload);
        await loginPage.fillPassword(config.credentials.valid.password);
        await loginPage.clickLoginButton();
        await loginPage.waitForTimeout(2000);

        // Assert
        const currentURL = await loginPage.getCurrentURL();
        expect(currentURL).toContain('/login');

        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toBeTruthy();
      });
    });
  });

  test.describe('Null Byte Injection', () => {
    test('should handle null bytes in username field', async () => {
      // Arrange
      const nullBytePayload = 'user\x00admin';

      // Act
      await loginPage.fillUsername(nullBytePayload);
      const value = await loginPage.getUsernameValue();

      // Assert
      expect(await loginPage.isUsernameFieldVisible()).toBe(true);
    });

    test('should handle null bytes in password field', async () => {
      // Arrange
      const nullBytePayload = 'pass\x00word';

      // Act
      await loginPage.fillPassword(nullBytePayload);
      const value = await loginPage.getPasswordValue();

      // Assert
      expect(await loginPage.isPasswordFieldVisible()).toBe(true);
    });
  });

  test.describe('Input Validation Helper', () => {
    test('should validate XSS attempts in inputs', async () => {
      // Arrange
      const xssPayload = '<script>alert("XSS")</script>';

      // Act
      const validation = securityHelper.validateInputSecurity(xssPayload);

      // Assert
      expect(validation.isSafe).toBe(false);
      expect(validation.issues.length).toBeGreaterThan(0);
      expect(validation.issues).toContain('Script tag detected');
    });

    test('should validate input length', async () => {
      // Arrange
      const longInput = 'a'.repeat(300);

      // Act
      const validation = securityHelper.validateInputLength(longInput, 1, 255);

      // Assert
      expect(validation.isValid).toBe(false);
      expect(validation.issues.length).toBeGreaterThan(0);
    });

    test('should detect malformed input patterns', async () => {
      // Arrange
      const malformedInput = '\x00\x01\x02';

      // Act
      const validation = securityHelper.validateInputFormat(malformedInput);

      // Assert
      expect(validation.isMalformed).toBe(true);
      expect(validation.issues.length).toBeGreaterThan(0);
    });
  });

  test.describe('Security Challenge Detection', () => {
    test('should check for CAPTCHA during security tests', async () => {
      // Act
      const hasCaptcha = await securityHelper.detectCaptcha();

      // Assert
      console.log(`CAPTCHA present: ${hasCaptcha}`);
    });

    test('should check for rate limiting after multiple failed attempts', async () => {
      // Act
      for (let i = 0; i < 3; i++) {
        await loginPage.loginWithInvalidCredentials();
        await loginPage.waitForTimeout(1000);
      }

      const isRateLimited = await securityHelper.isRateLimited();

      // Assert
      console.log(`Rate limited: ${isRateLimited}`);
    });

    test('should check if page access is restricted', async () => {
      // Act
      const isRestricted = await securityHelper.isPageAccessRestricted();

      // Assert
      expect(isRestricted).toBe(false);
    });

    test('should check for MFA/2FA challenge', async () => {
      // Act
      const hasMFAChallenge = await securityHelper.detectMFAChallenge();

      // Assert
      console.log(`MFA/2FA challenge detected: ${hasMFAChallenge}`);
      // Note: This depends on the actual application implementation
    });

    test('should check for bot protection challenge', async () => {
      // Act
      const hasBotChallenge = await securityHelper.detectBotChallenge();

      // Assert
      console.log(`Bot challenge detected: ${hasBotChallenge}`);
      // Note: This depends on the actual application implementation
    });

    test('should detect suspicious redirects', async () => {
      // Act
      const hasSuspiciousRedirect = await securityHelper.detectSuspiciousRedirect();

      // Assert
      console.log(`Suspicious redirect detected: ${hasSuspiciousRedirect}`);
      // Note: This checks for unusual redirect patterns
    });

    test('should validate SSL/TLS certificate', async () => {
      // Act
      const isSSLValid = await securityHelper.validateSSLCertificate();

      // Assert
      console.log(`SSL/TLS valid: ${isSSLValid}`);
      expect(isSSLValid).toBe(true);
    });
  });
});
