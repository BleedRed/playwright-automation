# Test Scenarios Documentation

## Overview
This document provides detailed information about all test scenarios implemented in the Playwright automation framework.

## Test Scenarios by Category

### 1. Login Functionality Tests (`login.spec.ts`)

#### Valid Credentials Tests
- **Successfully login with valid credentials**
  - Verifies user can login with correct username and password
  - Checks redirect to dashboard
  - Validates session creation

- **Display welcome message after successful login**
  - Confirms welcome message is shown
  - Verifies user information is displayed

- **Show logout button after successful login**
  - Ensures logout button appears on dashboard
  - Validates logout functionality is available

- **No error message on successful login**
  - Confirms no error messages appear
  - Validates clean success state

#### Invalid Credentials Tests
- **Fail login with invalid credentials**
  - Tests rejection of wrong password
  - Validates error message display
  - Ensures user stays on login page

- **Display error for wrong password**
  - Shows specific error message
  - Confirms form fields retain values

- **Display error for non-existent user**
  - Tests behavior with unknown username
  - Validates appropriate error response

- **Remain on login page after failed login**
  - Confirms no unauthorized redirect
  - Checks URL remains on login page

- **Keep form values after failed login**
  - Validates username is retained
  - Checks password field state

#### Form Validation Tests
- **Username field visible and editable**
- **Password field visible and editable**
- **Login button enabled on page load**
- **Clear form functionality**
- **Remember me option handling**

#### Security Initial Checks
- **CAPTCHA detection on login page**
- **Bot challenge detection**
- **Login page accessibility**

---

### 2. Security Validation Tests (`securityValidations.spec.ts`)

#### Script Injection Attempts
Tests various XSS payloads in both username and password fields:
- `<script>alert("XSS")</script>`
- `"><script>alert("XSS")</script>`
- `javascript:alert("XSS")`
- `<img src=x onerror="alert('XSS')">`
- `<svg onload="alert('XSS')">`

**Validation:**
- Script is not executed
- Page remains intact
- Error message is displayed
- User cannot bypass authentication

#### HTML Injection Attempts
Tests HTML injection in form fields:
- `<b>Bold Text</b>`
- `<iframe src="javascript:void(0)"></iframe>`
- HTML entity encoding attempts
- DOM manipulation attempts

**Validation:**
- HTML is not rendered
- Tags are escaped properly
- Page structure remains intact
- No unwanted content injection

#### Special Characters Input
Tests handling of special characters:
- `!@#$%^&*()`
- `<>?":{}|`
- Unicode and emoji characters
- SQL operators and delimiters

**Validation:**
- Characters are accepted without errors
- Form processing is not broken
- No injection vulnerabilities
- Database-safe handling

#### Excessively Long Input
Tests application behavior with large inputs:
- **10,000 character username**
- **10,000 character password**
- **Form submission with long input**

**Validation:**
- Form handles long input gracefully
- No crashes or timeouts
- Appropriate truncation or rejection
- Server-side validation in place

#### Malformed Input
Tests handling of malformed or control characters:
- Unmatched quotes: `""""""`
- Control characters: `\x00\x01\x02`
- Null bytes: `\x00`
- Whitespace-only input
- XML/HTML-like patterns: `<?xml`, `<!--`

**Validation:**
- Malformed input is handled safely
- No parsing errors
- Appropriate error messages
- Page remains functional

#### SQL Injection Attempts
Tests SQL injection vulnerabilities:
- `' OR '1'='1`
- `' OR 1=1--`
- `admin'--`
- `' UNION SELECT * FROM users--`
- `'; DROP TABLE users;--`

**Validation:**
- SQL injection is prevented
- User remains on login page
- Error messages do not expose database info
- Credentials are not bypassed

#### Null Byte Injection
Tests null byte handling:
- `user\x00admin`
- `pass\x00word`

**Validation:**
- Null bytes are handled safely
- No string truncation bypass
- Page remains accessible

#### Input Validation Helper
Tests security helper methods:
- **XSS detection in inputs**
  - Identifies script tags
  - Detects event handlers
  - Flags JavaScript protocols

- **Input length validation**
  - Minimum length enforcement
  - Maximum length enforcement
  - Appropriate error reporting

- **Malformed input detection**
  - Identifies control characters
  - Detects unmatched quotes
  - Flags null bytes

#### Security Challenge Detection
- **CAPTCHA detection**
  - Identifies Google reCAPTCHA
  - Detects hCaptcha
  - Recognizes custom CAPTCHA

- **Rate limiting detection**
  - Multiple failed attempts
  - Rate limit message display
  - Appropriate cooldown handling

- **Access restriction detection**
  - 403 Forbidden responses
  - Access denied messages
  - Blocking indicators

---

### 3. Session Validation Tests (`sessionValidation.spec.ts`)

#### Logout and Session Invalidation
- **Successfully logout and invalidate session**
  - User can logout
  - Session is terminated
  - Redirect to login page

- **Redirect to login page after logout**
  - Verifies URL change to login
  - Confirms login form visibility

- **Cannot access dashboard after logout**
  - Direct navigation to dashboard fails
  - Automatic redirect to login
  - Session tokens are invalidated

- **Session cookies cleared after logout**
  - Session cookies are removed/invalidated
  - Tracking cookies appropriately handled
  - No residual session data

#### Session Persistence
- **Maintain session across page navigations**
  - Navigate between pages while logged in
  - Session remains valid
  - User stays authenticated

- **Maintain session with page refresh**
  - Page reload preserves session
  - User remains logged in
  - Session data restored

#### Re-login After Logout
- **Cannot use same session after logout**
  - Old session is invalid
  - Direct dashboard access fails
  - Forced to re-authenticate

- **Allow re-login with same credentials**
  - Successfully login again
  - New session is created
  - User has full access

- **Create new session on re-login**
  - New session ID is generated
  - Previous session tokens are invalidated
  - Fresh authentication context

#### Session Timeout
- **Graceful handling of session expiration**
  - Session timeout is handled
  - User is notified
  - Redirect to login occurs

#### Concurrent Sessions
- **Multiple login contexts**
  - Can login from different browsers
  - Each context has independent session
  - No session interference

#### Logout Functionality
- **Display logout button when logged in**
  - Visible and clickable
  - Functional and responsive

- **No logout button when not logged in**
  - Logout option not available
  - Prevents accidental clicks

- **Analytics event on logout**
  - Logout activity is tracked
  - Audit logs record logout events
  - Analytics properly recorded

---

## Test Data

### Valid Credentials
```
Username: testuser@example.com
Password: SecurePassword123!
```

### Invalid Credentials
```
Username: invaliduser@example.com
Password: WrongPassword123!
```

### Security Payloads
See `src/config/config.ts` for complete list of:
- Script injection payloads
- HTML injection payloads
- Special characters
- Excessively long input (10,000 chars)
- Malformed input patterns

---

## Running Specific Test Scenarios

```bash
# Run all login tests
npm run test:login

# Run all security tests
npm run test:security

# Run all session tests
npm run test:session

# Run specific test
npx playwright test -g "should successfully login"

# Run tests with tag
npx playwright test --grep @security

# Run with timeout
npx playwright test tests/login.spec.ts --timeout=60000
```

---

## Expected Results

### All Security Tests Should Pass
- ✅ No XSS vulnerabilities
- ✅ No HTML injection vulnerabilities
- ✅ No SQL injection vulnerabilities
- ✅ Proper input validation
- ✅ Secure session management
- ✅ Appropriate error handling

### All Session Tests Should Pass
- ✅ Session properly created on login
- ✅ Session invalidated on logout
- ✅ Cannot reuse expired sessions
- ✅ Proper session lifecycle management

### All Login Tests Should Pass
- ✅ Valid login succeeds
- ✅ Invalid login fails with proper error
- ✅ Form validation works correctly
- ✅ UI elements display appropriately

---

## Notes

- Test data can be customized via `.env` file
- Security payloads can be extended in `src/config/config.ts`
- All tests use proper wait strategies (no arbitrary sleeps)
- Screenshots and videos captured on failures
- Tests are independent and can run in any order
- Parallel execution is enabled for faster test runs
