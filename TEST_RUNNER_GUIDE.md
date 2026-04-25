/**
 * Test Runner Script (Alternative Shell Version)
 * Run specific test suites using npm scripts
 */

# Run all tests
npm test

# Run specific test suite
npm run test:login         # Run login tests
npm run test:security      # Run security tests
npm run test:session       # Run session tests

# Run with specific browser
npm run test:chromium      # Run on Chromium
npm run test:firefox       # Run on Firefox
npm run test:webkit        # Run on WebKit

# Run in different modes
npm run test:ui            # Run in UI mode
npm run test:debug         # Run in debug mode
npm run test:headed        # Run with visible browser

# View reports
npm run test:report        # Show HTML report

# Build and lint
npm run build              # Build TypeScript
npm run lint               # Run ESLint
