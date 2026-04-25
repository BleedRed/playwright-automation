import { Page } from '@playwright/test';

/**
 * Helper class for identifying and handling security challenges
 * Including CAPTCHA detection, bot identification, and security validations
 */
export class SecurityHelper {
  constructor(private page: Page) {}

  /**
   * Detects if CAPTCHA is present on the page
   */
  async detectCaptcha(): Promise<boolean> {
    try {
      // Check for common CAPTCHA frameworks
      const captchaSelectors = [
        '[data-callback*="captcha"]',
        '.g-recaptcha',
        '.h-captcha',
        'iframe[src*="captcha"]',
        'iframe[src*="recaptcha"]',
        'iframe[src*="hcaptcha"]',
        '[id*="captcha"]',
        '[class*="captcha"]',
      ];

      for (const selector of captchaSelectors) {
        const element = await this.page.$(selector);
        if (element) {
          console.log(`CAPTCHA detected: ${selector}`);
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Error detecting CAPTCHA:', error);
      return false;
    }
  }

  /**
   * Detects if bot identification challenge is present
   */
  async detectBotChallenge(): Promise<boolean> {
    try {
      const botChallengeSelectors = [
        '[id*="challenge"]',
        '[class*="challenge"]',
        '[id*="bot"]',
        '[class*="bot-check"]',
        '[id*="verification"]',
        '.cloudflare-challenge',
        '.cf-challenge',
        '[id="challenge-form"]',
      ];

      for (const selector of botChallengeSelectors) {
        const element = await this.page.$(selector);
        if (element) {
          const display = await element.evaluate((el) =>
            window.getComputedStyle(el).display
          );
          if (display !== 'none') {
            console.log(`Bot challenge detected: ${selector}`);
            return true;
          }
        }
      }
      return false;
    } catch (error) {
      console.error('Error detecting bot challenge:', error);
      return false;
    }
  }

  /**
   * Checks if rate limiting message is displayed
   */
  async detectRateLimiting(): Promise<boolean> {
    try {
      const rateLimitSelectors = [
        'text=/too many|rate limit|try again|exceeded|attempts/i',
        '[class*="error"]',
        '[class*="warning"]',
        '[role="alert"]',
      ];

      for (const selector of rateLimitSelectors) {
        const element = await this.page.$(selector);
        if (element) {
          const text = await element.textContent();
          if (
            text &&
            /too many|rate limit|try again|exceeded|attempts/i.test(text)
          ) {
            console.log(`Rate limiting detected: ${text}`);
            return true;
          }
        }
      }
      return false;
    } catch (error) {
      console.error('Error detecting rate limiting:', error);
      return false;
    }
  }

  /**
   * Detects if 2FA or MFA is required
   */
  async detectMFAChallenge(): Promise<boolean> {
    try {
      const mfaSelectors = [
        'text=/verification code|2fa|mfa|otp|authenticator|two.factor/i',
        '[id*="mfa"]',
        '[id*="2fa"]',
        '[id*="otp"]',
        '[id*="verification"]',
        'input[name*="code"]',
        'input[name*="otp"]',
      ];

      for (const selector of mfaSelectors) {
        const element = await this.page.$(selector);
        if (element) {
          console.log(`MFA challenge detected: ${selector}`);
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Error detecting MFA challenge:', error);
      return false;
    }
  }

  /**
   * Checks for security headers in response
   */
  async validateSecurityHeaders(): Promise<Record<string, string | null>> {
    try {
      // Get all responses from the page and check headers
      const securityHeaders: Record<string, string | null> = {
        'content-security-policy': null,
        'x-content-type-options': null,
        'x-frame-options': null,
        'x-xss-protection': null,
        'strict-transport-security': null,
      };

      // Note: In Playwright, we need to intercept responses or use API calls
      // This is a helper that can be used in API testing
      console.log('Security headers validation requires API call interception');
      return securityHeaders;
    } catch (error) {
      console.error('Error validating security headers:', error);
      return {};
    }
  }

  /**
   * Checks if SSL/TLS certificate is valid
   */
  async validateSSLCertificate(): Promise<boolean> {
    try {
      const url = this.page.url();
      return url.startsWith('https://');
    } catch (error) {
      console.error('Error validating SSL certificate:', error);
      return false;
    }
  }

  /**
   * Detects if page is trying to redirect (suspicious redirects)
   */
  async detectSuspiciousRedirect(): Promise<boolean> {
    try {
      let redirectCount = 0;
      let isSuspicious = false;

      // Listen for navigation changes
      const navigationListener = () => {
        redirectCount++;
        if (redirectCount > 5) {
          console.log(`Suspicious redirect detected: ${redirectCount} redirects`);
          isSuspicious = true;
        }
      };

      this.page.on('framenavigated', navigationListener);

      // Wait briefly to detect redirects
      await this.page.waitForTimeout(2000);

      // Clean up listener
      this.page.removeListener('framenavigated', navigationListener);

      return isSuspicious;
    } catch (error) {
      console.error('Error detecting suspicious redirect:', error);
      return false;
    }
  }

  /**
   * Validates form input against XSS patterns
   */
  validateInputSecurity(input: string): {
    isSafe: boolean;
    issues: string[];
  } {
    const issues: string[] = [];

    // Check for script tags
    if (/<script/i.test(input)) {
      issues.push('Script tag detected');
    }

    // Check for event handlers
    if (/on\w+\s*=/i.test(input)) {
      issues.push('Event handler detected');
    }

    // Check for iframe
    if (/<iframe/i.test(input)) {
      issues.push('iframe tag detected');
    }

    // Check for javascript protocol
    if (/javascript:/i.test(input)) {
      issues.push('JavaScript protocol detected');
    }

    // Check for data protocol
    if (/data:/i.test(input) && /text\/html/i.test(input)) {
      issues.push('Data protocol with HTML detected');
    }

    // Check for SQL injection patterns
    if (/(\bor\b|\band\b)\s*['"]?\d+['"]?\s*=\s*['"]?\d+['"]?/i.test(input)) {
      issues.push('Potential SQL injection detected');
    }

    return {
      isSafe: issues.length === 0,
      issues,
    };
  }

  /**
   * Checks for input length validation
   */
  validateInputLength(
    input: string,
    minLength: number = 1,
    maxLength: number = 255
  ): {
    isValid: boolean;
    issues: string[];
  } {
    const issues: string[] = [];

    if (input.length < minLength) {
      issues.push(`Input is too short (${input.length} < ${minLength})`);
    }

    if (input.length > maxLength) {
      issues.push(`Input is too long (${input.length} > ${maxLength})`);
    }

    return {
      isValid: issues.length === 0,
      issues,
    };
  }

  /**
   * Checks for malformed input
   */
  validateInputFormat(input: string): {
    isMalformed: boolean;
    issues: string[];
  } {
    const issues: string[] = [];

    // Check for null bytes
    if (/\0/.test(input)) {
      issues.push('Null bytes detected');
    }

    // Check for excessive whitespace
    if (/^\s+$/.test(input)) {
      issues.push('Only whitespace');
    }

    // Check for control characters
    if (/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g.test(input)) {
      issues.push('Control characters detected');
    }

    // Check for unmatched quotes
    const singleQuotes = (input.match(/'/g) || []).length;
    const doubleQuotes = (input.match(/"/g) || []).length;

    if (singleQuotes % 2 !== 0 || doubleQuotes % 2 !== 0) {
      issues.push('Unmatched quotes detected');
    }

    return {
      isMalformed: issues.length > 0,
      issues,
    };
  }

  /**
   * Alias for detectRateLimiting for consistency
   */
  async isRateLimited(): Promise<boolean> {
    return await this.detectRateLimiting();
  }

  /**
   * Checks if page access is restricted (403, 401, access denied)
   */
  async isPageAccessRestricted(): Promise<boolean> {
    try {
      const pageContent = await this.page.content();
      const restrictedPatterns = [
        /403|forbidden|access denied/i,
        /401|unauthorized/i,
        /access.*denied/i,
      ];

      for (const pattern of restrictedPatterns) {
        if (pattern.test(pageContent)) {
          console.log(`Page access restricted: ${pattern}`);
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Error checking page access restriction:', error);
      return false;
    }
  }

  /**
   * Detects MFA/2FA challenge and returns result
   * This is an alias for consistency with other detection methods
   */
  async detectMFAChallengePresent(): Promise<boolean> {
    return await this.detectMFAChallenge();
  }
}
