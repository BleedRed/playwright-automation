# Quick Start Guide

## 5-Minute Setup

### 1. Install Dependencies
```bash
npm install
npx playwright install
```

### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env with your test credentials and application URL
```

### 3. Run Tests
```bash
# Run all tests
npm test

# Run specific test suite
npm run test:login
npm run test:security
npm run test:session

# Run in UI mode (interactive)
npm run test:ui
```

### 4. View Results
```bash
npm run test:report
```

---

## Project Structure Quick Reference

| Directory | Purpose |
|-----------|---------|
| `src/config/` | Test configuration and test data |
| `src/pages/` | Page Object Model classes |
| `src/utils/` | Helper utilities and security checks |
| `tests/` | Test specification files |
| `test-results/` | Test execution reports and artifacts |

---

## Key Files

| File | Purpose |
|------|---------|
| `src/config/config.ts` | Centralized test data and URLs |
| `src/pages/LoginPage.ts` | Login page interactions |
| `src/pages/DashboardPage.ts` | Dashboard page interactions |
| `src/utils/securityHelper.ts` | Security testing utilities |
| `tests/login.spec.ts` | Login functionality tests |
| `tests/securityValidations.spec.ts` | Security validation tests |
| `tests/sessionValidation.spec.ts` | Session management tests |
| `tests/fixtures.ts` | Reusable test fixtures |
| `testRunner.js` | Interactive test runner script |

---

## Available npm Scripts

```bash
# Running Tests
npm test                    # Run all tests
npm run test:login         # Login tests only
npm run test:security      # Security tests only
npm run test:session       # Session tests only

# Browser-Specific Tests
npm run test:chromium      # Chrome/Chromium tests
npm run test:firefox       # Firefox tests
npm run test:webkit        # Safari/WebKit tests

# Test Modes
npm run test:ui            # Interactive UI mode
npm run test:debug         # Debugger mode
npm run test:headed        # Visible browser
npm run test:headed        # Headed mode

# Reporting & Building
npm run test:report        # View HTML report
npm run build              # Build TypeScript
npm run lint               # Run ESLint
npm run lint:fix           # Fix ESLint issues

# Test Runner Script
npm run test:runner        # Interactive test runner
npm run test:runner:login  # Run login tests via runner
```

---

## Common Test Patterns

### Test Valid Login
```typescript
test('should login successfully', async ({ loginPage, dashboardPage }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.loginWithValidCredentials();
  
  const isLoggedIn = await dashboardPage.isLoggedIn();
  expect(isLoggedIn).toBe(true);
});
```

### Test Invalid Login
```typescript
test('should fail with invalid credentials', async ({ loginPage }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.loginWithInvalidCredentials();
  
  const errorMsg = await loginPage.getErrorMessage();
  expect(errorMsg).toBeTruthy();
});
```

### Test Security (XSS)
```typescript
test('should prevent XSS injection', async ({ loginPage, page }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.fillUsername('<script>alert("XSS")</script>');
  await loginPage.fillPassword('password');
  await loginPage.clickLoginButton();
  
  const isPageIntact = await loginPage.isUsernameFieldVisible();
  expect(isPageIntact).toBe(true);
});
```

### Test Session Logout
```typescript
test('should invalidate session after logout', async ({ authenticatedPage }) => {
  const dashboardPage = new DashboardPage(authenticatedPage);
  await dashboardPage.logout();
  
  const currentURL = authenticatedPage.url();
  expect(currentURL).toContain('/login');
});
```

### Using Custom Fixtures
```typescript
test('with authenticated user', async ({ authenticatedPage, securityHelper }) => {
  // User is already logged in here
  const hasCaptcha = await securityHelper.detectCaptcha();
  expect(hasCaptcha).toBe(false);
});
```

---

## Configuration

### .env File
```env
BASE_URL=http://localhost:3000
VALID_USERNAME=testuser@example.com
VALID_PASSWORD=SecurePassword123!
ENV=staging
```

### Environment Variables via Command Line
```bash
# Override in command
BASE_URL=http://example.com npm test
```

---

## Debugging

### Debug Failed Tests
```bash
# Run in debug mode
npm run test:debug

# Or with specific file
npx playwright test tests/login.spec.ts --debug
```

### Run Single Test
```bash
# Match test name
npx playwright test -g "should successfully login"

# Run specific file
npx playwright test tests/login.spec.ts
```

### View Traces and Artifacts
```bash
# Tests create artifacts in test-results/
# - Screenshots on failure
# - Videos on failure
# - Trace files for debugging

npm run test:report  # View HTML report with all artifacts
```

---

## Folder Structure for Custom Tests

To add new tests:

1. **Create new spec file** in `tests/` directory:
```typescript
// tests/myFeature.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

test.describe('My Feature Tests', () => {
  test('should do something', async ({ page }) => {
    // Your test code
  });
});
```

2. **Add new page object** in `src/pages/`:
```typescript
// src/pages/MyPage.ts
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  // Your page methods
}
```

3. **Add test data** to `src/config/config.ts` if needed

---

## Continuous Integration

### GitHub Actions Workflow
```yaml
name: Tests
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
          name: test-results
          path: test-results/
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Tests timeout | Increase timeout in playwright.config.ts or use `--timeout=60000` |
| Element not found | Use `--debug` mode to inspect page, verify selectors |
| Login fails | Check .env credentials, ensure app is running on BASE_URL |
| CAPTCHA blocks tests | Update securityHelper to skip or handle CAPTCHA |
| Tests hang | Check for network requests, use `--workers=1` |

---

## Performance Tips

- Run tests in parallel: `npx playwright test --workers=4`
- Use specific browser: `npm run test:chromium` (instead of all)
- Focus on specific tests: `npx playwright test -g "login"`
- Disable videos/screenshots if not needed: Edit playwright.config.ts

---

## Next Steps

1. ✅ Review [FRAMEWORK_GUIDE.md](FRAMEWORK_GUIDE.md) for detailed documentation
2. ✅ Check [TEST_SCENARIOS.md](TEST_SCENARIOS.md) for test details
3. ✅ Read [TEST_RUNNER_GUIDE.md](TEST_RUNNER_GUIDE.md) for runner options
4. ✅ Customize test data in `src/config/config.ts`
5. ✅ Add your application's test credentials to `.env`
6. ✅ Run tests and review reports

---

## Support Resources

- [Playwright Official Documentation](https://playwright.dev)
- [Page Object Model Guide](https://playwright.dev/docs/pom)
- [Debugging Guide](https://playwright.dev/docs/debug)
- [Best Practices](https://playwright.dev/docs/best-practices)

---

## Quick Commands Cheat Sheet

```bash
# Setup
npm install && npx playwright install

# Run Tests
npm test                  # All tests
npm run test:login       # Login tests
npm run test:security    # Security tests
npm run test:session     # Session tests

# Debug & Develop
npm run test:ui          # Interactive mode
npm run test:debug       # Debugger
npm run test:headed      # Visible browser

# Reports
npm run test:report      # View results

# Build & Lint
npm run build            # Compile TypeScript
npm run lint             # Check code style
```

---

**Happy Testing! 🎭**
