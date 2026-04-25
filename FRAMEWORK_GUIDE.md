# Playwright Automation Framework - Comprehensive Guide

## Overview

This is a professional-grade Playwright automation testing framework built with TypeScript using the **Page Object Model (POM)** design pattern. It includes comprehensive test coverage for login functionality, security validations, and session management.

## Project Structure

```
.
├── src/
│   ├── config/
│   │   └── config.ts                 # Centralized test configuration
│   ├── pages/
│   │   ├── BasePage.ts               # Base class for all page objects
│   │   ├── LoginPage.ts              # Login page object model
│   │   └── DashboardPage.ts          # Dashboard page object model
│   └── utils/
│       └── securityHelper.ts         # Security testing utilities
├── tests/
│   ├── login.spec.ts                 # Login functionality tests
│   ├── securityValidations.spec.ts   # Security validation tests
│   ├── sessionValidation.spec.ts     # Session management tests
│   ├── fixtures.ts                   # Test fixtures and setup/teardown
│   └── example.spec.ts               # Example test file
├── playwright.config.ts              # Playwright configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Project dependencies and scripts
├── testRunner.js                     # Interactive test runner
├── .env.example                      # Environment configuration template
└── README.md                         # This file
```

## Features

### ✅ Test Coverage
- **Login Tests**: Valid credentials, invalid credentials, form validation
- **Security Tests**: XSS injection, HTML injection, SQL injection, special characters, long input, malformed input
- **Session Tests**: Logout, session invalidation, re-login, session persistence
- **CAPTCHA Detection**: Automatic detection of CAPTCHA and bot challenges
- **Security Challenges**: MFA detection, rate limiting checks, access restriction validation

### 🔐 Security Validations
- Script injection attempts
- HTML injection attempts
- Special character handling
- Excessively long input handling
- Malformed input handling
- SQL injection prevention
- Null byte injection detection
- XXS attack prevention

### 📱 Cross-Browser Testing
- Chromium (Chrome)
- Firefox
- WebKit (Safari)
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

### 🛠️ Utilities
- Page Object Model pattern
- Security Helper class
- Base Page helper methods
- Custom test fixtures
- Configuration management
- Interactive test runner

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Install Playwright browsers:**
```bash
npx playwright install
```

3. **Set up environment variables:**
```bash
cp .env.example .env
```

Edit `.env` with your actual test configuration:
```env
BASE_URL=http://localhost:3000
VALID_USERNAME=your-username@example.com
VALID_PASSWORD=your-password
```

## Running Tests

### Using npm scripts (Recommended)

```bash
# Run all tests
npm test

# Run specific test suite
npm run test:login          # Login tests only
npm run test:security       # Security tests only
npm run test:session        # Session tests only

# Run with specific browser
npm run test:chromium       # Chromium only
npm run test:firefox        # Firefox only
npm run test:webkit         # WebKit only

# Run in different modes
npm run test:ui             # Interactive UI mode
npm run test:debug          # Debug mode with Inspector
npm run test:headed         # With visible browser window

# View test report
npm run test:report
```

### Using Interactive Test Runner

```bash
# Start interactive runner
npm run test:runner

# Or run specific suite directly
npm run test:runner:login
npm run test:runner:security
npm run test:runner:session
npm run test:runner:all
```

### Using Playwright CLI

```bash
# Run all tests
npx playwright test

# Run with reporter
npx playwright test --reporter=html

# Run in UI mode
npx playwright test --ui

# Run specific file
npx playwright test tests/login.spec.ts

# Run tests matching pattern
npx playwright test -g "should successfully login"

# Run with specific workers
npx playwright test --workers=1
```

## Configuration

### Environment Variables (.env)

```env
# Application
BASE_URL=http://localhost:3000
ENV=staging

# Credentials
VALID_USERNAME=testuser@example.com
VALID_PASSWORD=SecurePassword123!
INVALID_USERNAME=invaliduser@example.com
INVALID_PASSWORD=WrongPassword123!

# Timeouts (milliseconds)
NAVIGATION_TIMEOUT=30000
ELEMENT_TIMEOUT=10000
API_TIMEOUT=15000

# Test Configuration
RETRY_FAILED_TESTS=2
PARALLEL_WORKERS=4
TEST_TIMEOUT=30000

# Debugging
DEBUG_MODE=false
SCREENSHOT_ON_FAILURE=true
VIDEO_ON_FAILURE=true
```

### Playwright Configuration (playwright.config.ts)

Key settings:
- **testDir**: `./tests` - Where test files are located
- **fullyParallel**: Tests run in parallel for faster execution
- **retries**: Automatic retry for failed tests in CI
- **workers**: Number of parallel test workers
- **reporters**: HTML, JSON, and JUnit reports
- **use.baseURL**: Default base URL for tests
- **use.trace**: Trace recording for debugging
- **screenshot**: Screenshots on test failures
- **video**: Video recording on test failures

## Page Object Models

### LoginPage

Located in `src/pages/LoginPage.ts`

**Key Methods:**
```typescript
async navigateToLoginPage(): Promise<void>
async login(username: string, password: string): Promise<void>
async loginWithValidCredentials(): Promise<void>
async loginWithInvalidCredentials(): Promise<void>
async fillUsername(username: string): Promise<void>
async fillPassword(password: string): Promise<void>
async clickLoginButton(): Promise<void>
async getErrorMessage(): Promise<string | null>
async getSuccessMessage(): Promise<string | null>
async isErrorMessageVisible(): Promise<boolean>
async isLoginButtonEnabled(): Promise<boolean>
async clearUsername(): Promise<void>
async clearPassword(): Promise<void>
async hasRememberMeOption(): Promise<boolean>
async toggleRememberMe(): Promise<void>
async waitForPageLoad(): Promise<void>
```

**Example Usage:**
```typescript
test('should login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.login('user@example.com', 'password123');
  expect(await loginPage.getSuccessMessage()).toBeTruthy();
});
```

### DashboardPage

Located in `src/pages/DashboardPage.ts`

**Key Methods:**
```typescript
async navigateToDashboard(): Promise<void>
async waitForDashboardLoad(): Promise<void>
async isLoggedIn(): Promise<boolean>
async getWelcomeMessage(): Promise<string | null>
async isLogoutButtonVisible(): Promise<boolean>
async logout(): Promise<void>
async getSessionInfo(): Promise<string | null>
async isSessionActive(): Promise<boolean>
async waitForLogoutComplete(timeout?: number): Promise<void>
```

### BasePage

Base class for all page objects with common helper methods.

**Key Methods:**
```typescript
async navigateTo(url: string): Promise<void>
async getCurrentUrl(): Promise<string>
async getPageTitle(): Promise<string>
async clickElement(selector: string): Promise<void>
async fillInput(selector: string, text: string): Promise<void>
async clearInput(selector: string): Promise<void>
async getInputValue(selector: string): Promise<string | null>
async getText(selector: string): Promise<string | null>
async isElementVisible(selector: string): Promise<boolean>
async isElementEnabled(selector: string): Promise<boolean>
async isElementPresent(selector: string): Promise<boolean>
async waitForElement(selector: string, timeout?: number): Promise<void>
async takeScreenshot(filename: string): Promise<void>
async pageContainsText(text: string): Promise<boolean>
```

## Security Testing

### SecurityHelper Class

Located in `src/utils/securityHelper.ts`

**Key Methods:**
```typescript
async detectCaptcha(): Promise<boolean>
async detectBotChallenge(): Promise<boolean>
async detectMFAChallenge(): Promise<boolean>
async isRateLimited(): Promise<boolean>
async isPageAccessRestricted(): Promise<boolean>
validateInputSecurity(input: string): { isSafe: boolean; issues: string[] }
validateInputLength(input: string, minLength, maxLength): { isValid: boolean; issues: string[] }
validateInputFormat(input: string): { isMalformed: boolean; issues: string[] }
```

**Security Payloads Testing:**

The framework includes pre-configured security payloads in `src/config/config.ts`:

```typescript
securityTestData: {
  scriptInjection: ['<script>alert("XSS")</script>', ...],
  htmlInjection: ['<b>Bold Text</b>', ...],
  specialCharacters: ['!@#$%^&*()', ...],
  excessivelyLongInput: 'a'.repeat(10000),
  malformedInput: ['<!--', '<?xml', ...]
}
```

## Test Fixtures

Custom test fixtures are defined in `tests/fixtures.ts`:

```typescript
// Fixture: Automatically logs in before test, logs out after
test('should work with authenticated session', async ({ authenticatedPage }) => {
  // Test code here
});

// Fixture: Provides initialized LoginPage instance
test('should have login page', async ({ loginPage }) => {
  await expect(loginPage.isUsernameFieldVisible()).toBeTruthy();
});

// Fixture: Provides initialized SecurityHelper instance
test('should detect security challenges', async ({ securityHelper }) => {
  const hasCaptcha = await securityHelper.detectCaptcha();
});
```

## Test Files

### login.spec.ts
Tests for login functionality:
- Valid credentials login
- Invalid credentials login
- Form validation
- Welcome message display
- Logout button visibility

### securityValidations.spec.ts
Tests for security:
- Script injection attempts
- HTML injection attempts
- Special characters handling
- Excessively long input
- Malformed input
- SQL injection prevention
- Null byte injection
- CAPTCHA detection
- Rate limiting detection

### sessionValidation.spec.ts
Tests for session management:
- Logout and session invalidation
- Session persistence
- Re-login after logout
- Session timeout handling
- Concurrent sessions
- Session data validation

## Debugging

### Debug Mode
```bash
npm run test:debug
```
Opens Playwright Inspector for step-by-step debugging.

### UI Mode
```bash
npm run test:ui
```
Interactive UI showing test execution in real-time.

### Headed Mode
```bash
npm run test:headed
```
Runs tests with visible browser windows.

### Screenshots and Videos
- Screenshots on failures: Automatically saved in `test-results/`
- Videos on failures: Automatically saved in `test-results/`
- Traces: Available for debugging failed tests

## Reports

### View HTML Report
```bash
npm run test:report
```

Reports include:
- Test results summary
- Individual test details
- Error messages and stack traces
- Screenshots on failures
- Timeline view

### Report Types

The framework generates multiple report formats (configured in `playwright.config.ts`):
- **HTML**: Detailed interactive report
- **JSON**: Machine-readable format
- **JUnit**: CI/CD integration compatible

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm test
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## Best Practices

### ✅ Do's
- Use Page Objects for all page interactions
- Separate test data into configuration files
- Use meaningful test descriptions
- Group related tests with `test.describe()`
- Use fixtures for common setup/teardown
- Wait for elements explicitly
- Use assertions from `@playwright/test`
- Maintain DRY (Don't Repeat Yourself) principle
- Document complex test scenarios

### ❌ Don'ts
- Avoid hardcoding selectors or test data
- Don't use `page.goto()` without proper waits
- Don't create long test methods (should be focused)
- Avoid using sleep/timeouts instead of waits
- Don't ignore warnings or errors
- Avoid creating interdependent tests
- Don't run all tests in headed mode normally

## Troubleshooting

### Tests timing out
- Increase timeout in `playwright.config.ts`
- Check if element selectors are correct
- Ensure application is running

### Elements not found
- Verify selectors are correct
- Check if element is within iframe
- Use `--debug` mode to inspect

### Authentication issues
- Verify credentials in `.env` file
- Check if login URL is correct
- Ensure application is accessible

### Report not generating
- Check `test-results/` directory permissions
- Ensure disk space is available
- Verify reporter configuration

## Contributing

1. Create feature branches for new tests
2. Follow existing code style
3. Add descriptive test names
4. Update documentation
5. Run all tests before submitting PR

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
- [Test Assertion API](https://playwright.dev/docs/test-assertions)
- [Advanced Playwright](https://playwright.dev/docs/advanced)

## License

MIT

## Support

For issues, questions, or suggestions, please refer to the project documentation or contact the development team.
