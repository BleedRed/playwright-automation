# Playwright Automation with TypeScript

A comprehensive test automation framework using Playwright and TypeScript for end-to-end testing.

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install
```

### 3. Run Your First Test

```bash
npm test
```

## 📂 Project Structure

```
.
├── src/                          # Source code and utilities
│   ├── pages/                    # Page Object Model classes
│   └── utils/                    # Helper utilities
├── tests/                        # Test files
│   ├── example.spec.ts          # Example test file
│   └── fixtures.ts              # Test fixtures
├── test-results/                # Test execution results
├── playwright-report/           # HTML test reports
├── playwright.config.ts         # Playwright configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Project dependencies
```

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in UI mode
```bash
npm run test:ui
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests for specific browser
```bash
npm run test:chromium    # Chrome/Chromium
npm run test:firefox     # Firefox
npm run test:webkit      # Safari/WebKit
```

### View HTML report
```bash
npm run test:report
```

## 📝 Writing Tests

### Basic Test Example

```typescript
import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

### Page Object Model

Create reusable page classes in `src/pages/`:

```typescript
import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    await this.page.fill('input[name="username"]', username);
    await this.page.fill('input[name="password"]', password);
    await this.page.click('button[type="submit"]');
  }
}
```

## 🔧 Configuration

### playwright.config.ts

Key configuration options:
- **testDir**: Directory containing test files
- **projects**: Configure multiple browsers (chromium, firefox, webkit)
- **webServer**: Start a server before running tests
- **use**: Global page settings (baseURL, traces, screenshots, videos)
- **retries**: Number of retries for failed tests
- **reporter**: Test reporting format (HTML, JSON, JUnit)

## 📊 Test Reports

After running tests, view the HTML report:

```bash
npx playwright show-report
```

Reports include:
- Test execution status
- Failure details
- Screenshots and videos
- Performance metrics

## 🎯 Best Practices

1. **Use Page Object Model**: Organize tests with reusable page classes
2. **Leverage Fixtures**: Use Playwright fixtures for setup/teardown
3. **Explicit Waits**: Use Playwright's built-in waiting mechanisms
4. **Environment Variables**: Store configs in `.env` files
5. **Keep Tests Independent**: Each test should be self-contained
6. **Use Data-Driven Tests**: Parameterize tests with multiple datasets

## 🔍 Debugging

### Debug Mode
```bash
npm run test:debug
```

### VS Code Debugger
Add breakpoints and use VS Code's debugger with Playwright Inspector.

### Environment Variables
```bash
# Enable Playwright Inspector
PWDEBUG=1 npm test

# Verbose logging
DEBUG=pw:api npm test
```

## 📦 Dependencies

- **@playwright/test**: Playwright testing library
- **typescript**: TypeScript compiler
- **eslint**: Code linting

## 🤝 Contributing

1. Create a new branch for your feature
2. Write tests for new functionality
3. Ensure all tests pass
4. Submit a pull request

## 📄 License

MIT

## 🆘 Troubleshooting

### Browsers not found
```bash
npx playwright install
```

### Module not found errors
```bash
npm install
```

### Port already in use
Update `baseURL` in `playwright.config.ts` or use a different port.

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [TypeScript Documentation](https://www.typescriptlang.org)
