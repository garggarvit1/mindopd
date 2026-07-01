import {test} from '@playwright/test';
import {envConfig} from "../utils/envConfig.ts";

test('Discover Patient Login Form Selectors', async({page})=>{
    // Navigate to patient login page
    await page.goto(envConfig.patientPortalUrl, { waitUntil: 'load', timeout: 20000 }).catch(() => {});
    
    console.log("\n========== PATIENT LOGIN PAGE DISCOVERY ==========");
    console.log("URL:", page.url());
    
    // Check for tabs
    const tabs = await page.locator('[role="tab"]').all();
    console.log("\nFound", tabs.length, "tabs:");
    for (let i = 0; i < tabs.length; i++) {
        const text = await tabs[i].textContent();
        const selected = await tabs[i].getAttribute('aria-selected');
        console.log(`  Tab ${i}: "${text}" (selected: ${selected})`);
    }
    
    // Click Email & Password tab with JavaScript
    console.log("\nClicking Email & Password tab...");
    try {
        await page.evaluate(() => {
            const tab = Array.from(document.querySelectorAll('[role="tab"]')).find(el => el.textContent?.includes('Email'));
            if (tab) {
                (tab as HTMLElement).click();
            }
        });
        await page.waitForTimeout(1500);
    } catch (e) {
        console.log("Error clicking tab:", e.message);
    }
    
    // Check tab panels
    try {
        const panels = await page.locator('[role="tabpanel"]').all();
        console.log("\nFound", panels.length, "tab panels");
    } catch (e) {
        console.log("Error getting tab panels:", e.message);
        return;
    }
    
    // Now discover all input fields more thoroughly
    const allInputs = await page.locator('input').all();
    console.log("\nFound", allInputs.length, "total input fields:");
    for (let i = 0; i < allInputs.length; i++) {
        const placeholder = await allInputs[i].getAttribute('placeholder');
        const type = await allInputs[i].getAttribute('type');
        const name = await allInputs[i].getAttribute('name');
        const id = await allInputs[i].getAttribute('id');
        const visible = await allInputs[i].isVisible().catch(() => false);
        console.log(`  Input ${i}: type="${type}", placeholder="${placeholder}", name="${name}", id="${id}", visible=${visible}`);
    }
    
    // Try alternative: find all visible inputs after tab click
    const visibleInputs = await page.locator('input:visible').all();
    console.log("\nVisible inputs:", visibleInputs.length);
    
    // Discover buttons
    const buttons = await page.locator('button').all();
    let signInButtonFound = false;
    for (let i = 0; i < buttons.length; i++) {
        const text = await buttons[i].textContent();
        if (text?.includes('Sign') || text?.includes('Log')) {
            const id = await buttons[i].getAttribute('id');
            const type = await buttons[i].getAttribute('type');
            console.log(`\n  Sign In/Login Button found: "${text?.trim()}" (type: ${type})`);
            signInButtonFound = true;
        }
    }
    if (!signInButtonFound) {
        console.log("\n  No Sign In/Login button found");
    }
    
    console.log("\n========== END DISCOVERY ==========\n");
});
