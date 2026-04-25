
import { BasePage } from './BasePage';
import config from '../config/config';
import { Page } from '@playwright/test';

/**
 * LoginPage - Page Object Model for Login functionality
 */
export class LoginPage extends BasePage {
  // Selectors for Practice Test Automation login form
  readonly usernameInput = 'input[type="text"][placeholder*="Username"], input[placeholder*="Username"], textbox[name="username"], input#username';
  readonly passwordInput = 'input[type="password"], textbox[name="password"], input#password';
  readonly loginButton = 'button:has-text("Submit"), input[type="submit"], button[type="submit"]';
  readonly errorMessage = '[class*="error"], [role="alert"], div:has-text("invalid"), [class*="invalid"]';
  readonly successMessage = '[class*="success"], [class*="congratulations"], div:has-text("successfully")';
  readonly logoutButton = 'a:has-text("Log out"), a:has-text("Logout"), button:has-text("Log out"), button:has-text("Logout"), [data-testid="logout"]';
  readonly rememberMeCheckbox = 'input[type="checkbox"]';
  readonly forgotPasswordLink = 'a:has-text("password")';
  readonly loginFormContainer = 'main, [role="main"], form';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage(): Promise<void> {
    await this.navigateTo('/practice-test-login/');
    await this.waitForElement(this.loginFormContainer);
  }

  /**
   * Fill username field
   */
  async fillUsername(username: string): Promise<void> {
    await this.fillInput(this.usernameInput, username);
  }

  /**
   * Fill password field
   */
  async fillPassword(password: string): Promise<void> {
    await this.fillInput(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    // Use getByRole for better compatibility with different button implementations
    
      await this.page.getByRole('button', { name: 'Submit' }).click();
    
  }

  /**
   * Perform login with provided credentials
   */
  async login(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Login with valid credentials from config
   */
  async loginWithValidCredentials(): Promise<void> {
    await this.navigateToLoginPage();
    await this.login(config.credentials.valid.username, config.credentials.valid.password);
    await this.waitForNavigationAfterLogin();
  }

  /**
   * Wait for navigation after login
   */
  async waitForNavigationAfterLogin(): Promise<void> {
    // Wait for either successful redirect or error message
    try {
      await Promise.race([
        this.page.waitForURL(/dashboard|admin|practice-test-login/, { timeout: 10000 }),
        this.waitForElement('[class*="error"], [role="alert"], .wp-login-error', 5000).catch(() => {}),
      ]);
    } catch {
      // Continue if timeout - page might already be loaded
    }
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string | null> {
    try {
      return await this.getText(this.errorMessage);
    } catch {
      return null;
    }
  }

  /**
   * Get success message text
   */
  async getSuccessMessage(): Promise<string | null> {
    try {
      return await this.getText(this.successMessage);
    } catch {
      return null;
    }
  }

  /**
   * Check if error message is visible
   */
  async isErrorMessageVisible(): Promise<boolean> {
    return await this.isElementVisible(this.errorMessage);
  }

  /**
   * Check if login form is visible
   */
  async isLoginFormVisible(): Promise<boolean> {
    return await this.isElementVisible(this.loginFormContainer);
  }

  /**
   * Perform logout
   */
  async logout(): Promise<void> {
    try {
      await this.clickElement(this.logoutButton);
      // Wait for logout to complete and redirect to login
      await this.page.waitForURL(/login|logout/);
    } catch (error) {
      console.log('Logout action failed or already logged out:', error);
    }
  }

  /**
   * Clear login form
   */
  async clearForm(): Promise<void> {
    await this.clearInput(this.usernameInput);
    await this.clearInput(this.passwordInput);
  }

  /**
   * Check if remember me checkbox exists
   */
  async hasRememberMeOption(): Promise<boolean> {
    return await this.isElementVisible(this.rememberMeCheckbox);
  }

  /**
   * Toggle remember me checkbox
   */
  async toggleRememberMe(): Promise<void> {
    const checkbox = await this.page.$(this.rememberMeCheckbox);
    if (checkbox) {
      await this.clickElement(this.rememberMeCheckbox);
    }
  }

  /**
   * Verify user is on login page
   */
  async verifyLoginPageLoaded(): Promise<boolean> {
    try {
      await this.page.waitForURL(/login/, { timeout: 5000 });
      return await this.isLoginFormVisible();
    } catch {
      return false;
    }
  }

  /**
   * Get username field value
   */
  async getUsernameValue(): Promise<string | null> {
    return await this.getInputValue(this.usernameInput);
  }

  /**
   * Get password field value
   */
  async getPasswordValue(): Promise<string | null> {
    return await this.getInputValue(this.passwordInput);
  }

  /**
   * Check if login button is enabled
   */
  async isLoginButtonEnabled(): Promise<boolean> {
    return await this.isElementEnabled(this.loginButton);
  }

  /**
   * Check if username field is visible
   */
  async isUsernameFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.usernameInput);
  }

  /**
   * Verify session is valid by checking if user can access protected resource
   */
  async verifySessionValid(): Promise<boolean> {
    try {
      const currentUrl = this.page.url();
      // Check if we're not on login page (indicating successful login)
      return !currentUrl.includes('/login');
    } catch {
      return false;
    }
  }

  /**
   * Verify session is invalid by checking if redirected to login
   */
  async verifySessionInvalid(): Promise<boolean> {
    try {
      await this.page.waitForURL(/login/, { timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}
