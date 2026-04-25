#!/usr/bin/env node

/**
 * Test Runner Script
 * Runs Playwright tests with different configurations
 */

const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

// Color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

// Test scenarios
const testScenarios = {
  all: {
    name: 'All Tests',
    command: 'playwright test',
    description: 'Run all tests across all browsers',
  },
  login: {
    name: 'Login Tests',
    command: 'playwright test tests/login.spec.ts',
    description: 'Run login functionality tests',
  },
  security: {
    name: 'Security Tests',
    command: 'playwright test tests/securityValidations.spec.ts',
    description: 'Run security validation tests',
  },
  session: {
    name: 'Session Tests',
    command: 'playwright test tests/sessionValidation.spec.ts',
    description: 'Run session validation tests',
  },
  chromium: {
    name: 'Chromium Tests',
    command: 'playwright test --project=chromium',
    description: 'Run all tests on Chromium browser',
  },
  firefox: {
    name: 'Firefox Tests',
    command: 'playwright test --project=firefox',
    description: 'Run all tests on Firefox browser',
  },
  webkit: {
    name: 'WebKit Tests',
    command: 'playwright test --project=webkit',
    description: 'Run all tests on WebKit browser',
  },
  ui: {
    name: 'UI Mode',
    command: 'playwright test --ui',
    description: 'Run tests in UI mode',
  },
  debug: {
    name: 'Debug Mode',
    command: 'playwright test --debug',
    description: 'Run tests in debug mode',
  },
  headed: {
    name: 'Headed Mode',
    command: 'playwright test --headed',
    description: 'Run tests in headed mode (visible browser)',
  },
};

/**
 * Print colored output to console
 */
function printColored(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

/**
 * Display available test scenarios
 */
function displayMenu() {
  printColored('\n╔════════════════════════════════════════╗', 'cyan');
  printColored('║     Playwright Test Runner Menu        ║', 'cyan');
  printColored('╚════════════════════════════════════════╝\n', 'cyan');

  console.log('Available test scenarios:\n');

  Object.entries(testScenarios).forEach(([key, scenario], index) => {
    console.log(
      `${colors.yellow}${index + 1}. ${key.toUpperCase()}${colors.reset} - ${scenario.name}`
    );
    console.log(`   ${scenario.description}\n`);
  });

  console.log(`${colors.yellow}0. EXIT${colors.reset} - Exit the runner\n`);
}

/**
 * Run a test command
 */
function runTest(scenario) {
  return new Promise((resolve) => {
    printColored(`\n▶ Running: ${scenario.name}\n`, 'blue');
    printColored(`Command: ${scenario.command}\n`, 'cyan');

    const child = exec(scenario.command, (error, stdout, stderr) => {
      if (error) {
        printColored(`\n✗ Tests failed with error:`, 'red');
        console.error(stderr);
        resolve(false);
      } else {
        printColored(`\n✓ ${scenario.name} completed successfully`, 'green');
        console.log(stdout);
        resolve(true);
      }
    });

    // Stream output in real-time
    child.stdout.on('data', (data) => {
      process.stdout.write(data);
    });

    child.stderr.on('data', (data) => {
      process.stderr.write(data);
    });
  });
}

/**
 * Main runner function
 */
async function main() {
  displayMenu();

  // If an argument is provided, run that scenario
  const args = process.argv.slice(2);

  if (args.length > 0) {
    const scenarioKey = args[0].toLowerCase();

    if (scenarioKey === '0' || scenarioKey === 'exit') {
      printColored('Goodbye!', 'yellow');
      process.exit(0);
    }

    const scenario = testScenarios[scenarioKey];

    if (!scenario) {
      printColored(`\n✗ Unknown scenario: ${scenarioKey}`, 'red');
      printColored('Available scenarios:', 'yellow');
      Object.keys(testScenarios).forEach((key) => {
        console.log(`  - ${key}`);
      });
      process.exit(1);
    }

    const success = await runTest(scenario);
    process.exit(success ? 0 : 1);
  } else {
    // Interactive mode
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    rl.question(
      `${colors.yellow}Enter test scenario (0-${Object.keys(testScenarios).length}): ${colors.reset}`,
      async (input) => {
        const choice = input.trim();

        if (choice === '0') {
          printColored('Goodbye!', 'yellow');
          rl.close();
          process.exit(0);
        }

        const scenarioIndex = parseInt(choice) - 1;
        const scenarios = Object.entries(testScenarios);

        if (scenarioIndex < 0 || scenarioIndex >= scenarios.length) {
          printColored('\n✗ Invalid choice', 'red');
          rl.close();
          process.exit(1);
        }

        const [key, scenario] = scenarios[scenarioIndex];
        const success = await runTest(scenario);

        rl.close();
        process.exit(success ? 0 : 1);
      }
    );
  }
}

// Run the main function
main().catch((error) => {
  printColored(`\n✗ Error: ${error.message}`, 'red');
  process.exit(1);
});
