// Import LoginLocators which contains all the selectors (locations) of elements on the login page
import {LoginLocators} from "../../locators/DoctorLoginLocators.ts";
// Import Page class from Playwright - this allows us to interact with browser pages
import {Page} from "@playwright/test";

export class LoginPage {  //This creates a reusable Page Object for the Login Page. Instead of writing login steps in every test, you write them once here.
    
    // Constructor - runs when a new LoginPage object is created
    // private page: Page = this parameter is stored as a private property and can be used in all methods below
    constructor(private page: Page) {  //The constructor takes a Page object and assigns it to the class property 'page' for use in other methods.
    }

    // Page is a Playwright class representing a browser tab/page.
    // This method logs in by filling username, password and clicking login button
    async login(username: string, password: string) {
        // Step 1: Click on the "Email & Password" tab to select the login method
        await this.selectEmailPasswordTab();
        // Step 2: Find the username input field using the locator and fill it with the provided username
        await this.page.locator(LoginLocators.usernameInput).fill(username)
        // Step 3: Find the password input field using the locator and fill it with the provided password
        await this.page.locator(LoginLocators.passwordInput).fill(password);
        // Step 4: Wait until the login button is visible/ready before clicking it
        await this.page.locator(LoginLocators.loginButton).waitFor();   // Wait until the login button is visible
        // Step 5: Click the login button to submit the login form
        await this.page.locator(LoginLocators.loginButton).click();    // Click the login button
    }

    // This method navigates to the application URL
    // "goto" opens the specified URL in the browser
    async navigate() {
        // Open the MindOPD application URL
        await this.page.goto('https://app.mindopd.com/');
    }

    // This method finds and clicks the "Email & Password" tab on the login page
    // getByRole finds elements by their role (like tab, button, etc.)
    async selectEmailPasswordTab() {
        // Find a tab element with the name "Email & Password" and click it
        await this.page.getByRole('tab', {name: 'Email & Password'}).click();
    }
}