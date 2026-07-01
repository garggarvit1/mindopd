# Patient Login Test Suite Documentation

## Overview
This test suite contains automated tests for patient login functionality on MindOPD platform.

## Files Created

### 1. **PatientLoginLocators.ts** (`locators/PatientLoginLocators.ts`)
Contains all the CSS selectors/locators for the patient login form elements.

**Locators:**
- `emailInput`: Input field for email address
  - Selector: `input[placeholder='Enter your email']`
- `passwordInput`: Input field for password  
  - Selector: `input[placeholder='Enter your password']`
- `signInButton`: Sign in button
  - Selector: `button:has-text('Sign in')`
- `emailPasswordTab`: Email & Password authentication tab
  - Selector: `[role='tab']:has-text('Email & Password')`
- `forgotPasswordLink`: Forgot Password link
  - Selector: `text=Forgot Password?`

### 2. **PatientLoginPage.ts** (`pages/PatientLoginPage.ts`)
Page Object Model for patient login functionality. This class contains reusable methods for interacting with the login page.

**Methods:**
- `navigate()`: Navigates to the patient login page
  - URL: `https://app.mindopd.com/login?type=patient`
- `selectEmailPasswordTab()`: Switches to Email & Password tab
- `login(email: string, password: string)`: Performs login with email and password
- `waitForDashboardLoad()`: Waits for the dashboard to load after login
- `verifyLoginSuccess(expectedUrl: string)`: Verifies login was successful

### 3. **PatientLogin.spec.ts** (`tests/PatientLogin.spec.ts`)
Contains the actual test cases for patient login.

**Test Cases:**

#### Test 1: Patient Login with Valid Credentials
- **Description**: Tests patient login with the provided valid credentials
- **Steps**:
  1. Navigate to patient login page
  2. Enter email: `priyanka.karpe@best-quality.in`
  3. Enter password: `Athena@123`
  4. Click Sign In
  5. Verify successful login
- **Expected Result**: User should be logged in and redirected to dashboard/appointments page

#### Test 2: Verify Patient Login Form Elements
- **Description**: Verifies that all form elements are present and visible
- **Steps**:
  1. Navigate to patient login page
  2. Switch to Email & Password tab
  3. Check visibility of email input field
  4. Check visibility of password input field
  5. Check visibility of Sign In button
- **Expected Result**: All form elements should be visible

## Test Credentials

```
Email: priyanka.karpe@best-quality.in
Password: Athena@123
```

## Running the Tests

### Run all patient login tests:
```bash
npx playwright test tests/PatientLogin.spec.ts
```

### Run with headed browser (see browser in action):
```bash
npx playwright test tests/PatientLogin.spec.ts --headed
```

### Run with specific browser:
```bash
npx playwright test tests/PatientLogin.spec.ts --project=chromium
```

### Run a specific test:
```bash
npx playwright test tests/PatientLogin.spec.ts -g "Patient Login with valid credentials"
```

### Run in debug mode:
```bash
npx playwright test tests/PatientLogin.spec.ts --debug
```

## Test Flow Diagram

```
Start
  ↓
Navigate to Login Page
  ↓
Select Email & Password Tab
  ↓
Fill Email: priyanka.karpe@best-quality.in
  ↓
Fill Password: Athena@123
  ↓
Click Sign In Button
  ↓
Wait for Navigation/Response
  ↓
Verify URL Changed or Error Message
  ↓
End
```

## Page Object Architecture

```
PatientLoginPage (Page Object)
├── navigate()
├── selectEmailPasswordTab()
├── login(email, password)
├── waitForDashboardLoad()
└── verifyLoginSuccess(expectedUrl)

PatientLoginLocators (Selector Repository)
├── emailInput
├── passwordInput
├── signInButton
├── emailPasswordTab
└── forgotPasswordLink

PatientLogin.spec.ts (Test Cases)
├── Test 1: Valid Credentials
└── Test 2: Form Elements Verification
```

## Best Practices Followed

1. **Page Object Model**: Separates test logic from page selectors
2. **Locator Centralization**: All selectors are stored in `PatientLoginLocators.ts`
3. **Reusable Methods**: Login logic is encapsulated in `PatientLoginPage` class
4. **Clear Test Names**: Test names clearly describe what is being tested
5. **Proper Waits**: Uses explicit waits instead of hard-coded delays
6. **Error Handling**: Tests include error message verification
7. **Modularity**: Tests can be easily extended with additional scenarios

## Expected Login Success Indicators

After successful login, one of the following should occur:
- URL should change from `/login` to a dashboard/appointments/profile page
- Patient should see their dashboard or appointment list
- Page title should indicate patient portal
- Session/token should be stored in browser

## Notes

- The credentials provided are for patient account: `priyanka.karpe@best-quality.in`
- Patient login uses the same portal as doctor login but may have different access levels
- The test includes a form validation test to ensure all elements are properly loaded
- Tests use Playwright's best practices for element detection and waits

## Troubleshooting

### Test Fails with "Element not found"
- Ensure the login page has fully loaded before clicking elements
- Check that you're on the correct URL: `https://app.mindopd.com/login?type=patient`

### Test Times Out During Login
- The server might be slow to respond
- Increase timeout in the test: `await page.waitForTimeout(5000)`
- Check network tab in browser for failed requests

### Credentials Not Working
- Verify the email and password are correct
- Check if the account exists and is active
- Check if there are any login restrictions or 2FA enabled

## Future Enhancements

1. Add test for "Forgot Password" functionality
2. Add test for OTP/Phone-based login
3. Add test for Google login integration
4. Add test for profile/account access after login
5. Add test for session timeout
6. Add test for logout functionality
7. Add performance testing for login flow
