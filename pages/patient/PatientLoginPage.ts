import {PatientLoginLocators} from "../../locators/PatientLoginLocators.ts";
import {Page} from "@playwright/test";
import {envConfig} from "../../utils/envConfig.ts";

export class PatientLoginPage {
    
    constructor(private page: Page) {
    }

    // This method navigates to the patient login page
    async navigate(portalUrl?: string) {
        const url = portalUrl || envConfig.patientPortalUrl;
        try {
            await this.page.goto(url, { waitUntil: 'networkidle' });
            await this.page.waitForLoadState('domcontentloaded');
        } catch (e) {
            console.log("Navigation warning:", e);
            // Continue even if navigation has issues
        }
    }
    
    // Method to navigate to the admin panel for patient testing (for reference)
    async navigateToAdminPanel() {
        // NOTE: This will show "Patients cannot access the admin panel" message
        // Patients should use the actual patient portal instead
        const url = envConfig.patientPortalUrl;
        await this.page.goto(url, { waitUntil: 'networkidle' });
    }

    // This method selects the Email & Password tab
    async selectEmailPasswordTab() {
        try {
            const tab = this.page.getByRole('tab', {name: 'Email & Password'});
            await tab.waitFor({ timeout: 5000 });
            await tab.click();
            
            // Wait for the email input to become visible (panel switches)
            const emailInput = this.page.locator(PatientLoginLocators.emailInput);
            await emailInput.waitFor({ state: 'visible', timeout: 5000 });
            
            console.log("✓ Email & Password tab selected and form loaded");
        } catch (e) {
            console.error("✗ Failed to select Email & Password tab:", e.message);
            throw e;
        }
    }

    // This method logs in with email and password
    async login(email: string, password: string) {
        // Step 1: Select the Email & Password tab (also waits for form to load)
        await this.selectEmailPasswordTab();
        
        // Step 2: Fill in the email address
        const emailInput = this.page.locator(PatientLoginLocators.emailInput);
        await emailInput.fill(email);
        await this.page.waitForTimeout(300);
        
        // Step 3: Fill in the password
        const passwordInput = this.page.locator(PatientLoginLocators.passwordInput);
        await passwordInput.fill(password);
        await this.page.waitForTimeout(300);
        
        // Step 4: Click the login button
        const signInButton = this.page.locator(PatientLoginLocators.signInButton);
        await signInButton.click();
    }

    // This method waits for the patient dashboard to load after successful login
    async waitForDashboardLoad() {
        await this.page.waitForLoadState('networkidle');
    }

    // This method checks if login was successful by verifying URL change
    async verifyLoginSuccess(expectedUrl: string) {
        await this.page.waitForURL(expectedUrl, {timeout: 5000});
    }
}
