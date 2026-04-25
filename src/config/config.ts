/**
 * Configuration file for test data and environment URLs
 */

export const testConfig = {
  // Application URL
  baseURL: process.env.BASE_URL || 'https://practicetestautomation.com/',

  // Credentials object that matches test expectations
  credentials: {
    valid: {
      username: process.env.VALID_USERNAME || 'student',
      password: process.env.VALID_PASSWORD || 'Password123',
    },
    invalid: [
      {
        username: 'incorrectUser',
        password: 'WrongPassword123!',
        description: 'Invalid credentials - wrong username',
      },
      {
        username: 'nonexistent@example.com',
        password: 'AnyPassword123!',
        description: 'Non-existent user',
      },
    ],
  },

  // Legacy valid/invalid users for backwards compatibility
  validUser: {
    username: process.env.VALID_USERNAME || 'student',
    password: process.env.VALID_PASSWORD || 'Password123',
  },

  invalidUsers: [
    {
      username: 'incorrectUser',
      password: 'WrongPassword123!',
      description: 'Invalid credentials - wrong username',
    },
    {
      username: 'nonexistent@example.com',
      password: 'AnyPassword123!',
      description: 'Non-existent user',
    },
  ],

  // Security test data
  securityTestData: {
    scriptInjection: [
      '<script>alert("XSS")</script>',
      '<img src=x onerror="alert(\'XSS\')">',
      'javascript:alert("XSS")',
      '<svg/onload=alert("XSS")>',
    ],
    htmlInjection: [
      '<img src="x" alt="test">',
      '<iframe src="javascript:void(0)"></iframe>',
      '<body onload="alert(\'XSS\')">',
      '<input type="hidden" value="malicious">',
    ],
    specialCharacters: [
      '!@#$%^&*()',
      '<>?":{}|',
      '\'\";DROP TABLE users;--',
      '\\x00\\x01\\x02',
    ],
    excessivelyLongInput: 'a'.repeat(10000),
    malformedInput: [
      '""""""',
      '\n\n\n\n',
      '\t\t\t\t',
      '\x00\x00\x00',
      '\\\\\\\\',
    ],
  },

  // Security payloads (legacy)
  securityPayloads: {
    scriptInjection: [
      '<script>alert("XSS")</script>',
      '<img src=x onerror="alert(\'XSS\')">',
      'javascript:alert("XSS")',
      '<svg/onload=alert("XSS")>',
    ],
    htmlInjection: [
      '<img src="x" alt="test">',
      '<iframe src="javascript:void(0)"></iframe>',
      '<body onload="alert(\'XSS\')">',
      '<input type="hidden" value="malicious">',
    ],
    specialCharacters: [
      '!@#$%^&*()',
      '<>?":{}|',
      '\'\";DROP TABLE users;--',
      '\\x00\\x01\\x02',
    ],
    excessivelyLongInput: 'a'.repeat(10000),
    malformedInput: [
      '""""""',
      '\n\n\n\n',
      '\t\t\t\t',
      '\x00\x00\x00',
      '\\\\\\\\',
    ],
  },

  // Timeouts
  timeouts: {
    navigation: 30000,
    element: 10000,
    apiCall: 15000,
  },

  // Test environment
  environment: process.env.ENV || 'staging',
};

export default testConfig;
