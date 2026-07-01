export const PatientLoginLocators = {
    // Email & Password form inputs (confirmed by discovery)
    emailInput: "input[type='email']",
    passwordInput: "input[type='password']",
    signInButton: "button[type='submit']",  // Contains "Login" text
    
    // Tab navigation
    emailPasswordTab: "[role='tab']:has-text('Email & Password')",
    phoneOtpTab: "[role='tab']:has-text('Phone & OTP')",
    
    // Common elements
    forgotPasswordLink: "text=Forgot Password?",
};
