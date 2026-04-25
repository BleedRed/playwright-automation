# Playwright TypeScript Automation Project

This is an automation testing project using Playwright with TypeScript.

## Project Overview

- **Framework**: Playwright
- **Language**: TypeScript
- **Purpose**: End-to-end test automation
- **Browsers Supported**: Chromium, Firefox, WebKit

## Key Features

- Cross-browser testing (Chrome, Firefox, Safari)
- Mobile device emulation
- Page Object Model pattern support
- HTML and JUnit reporting
- Screenshot and video capture on failures
- Test fixtures for common setup/teardown
- Helper utilities for common actions

## Getting Started

1. Install dependencies: `npm install`
2. Install browsers: `npx playwright install`
3. Run tests: `npm test`
4. View reports: `npm run test:report`

## Important Files

- `playwright.config.ts` - Main configuration
- `tests/` - Test files (.spec.ts files)
- `src/pages/` - Page Object Model classes
- `src/utils/` - Helper utilities
- `package.json` - Dependencies and scripts

## Development Workflow

Modify tests in the `tests/` directory and use the provided helper utilities in `src/utils/` for common actions.
