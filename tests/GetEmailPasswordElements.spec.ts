import {test} from '@playwright/test';
import {envConfig} from "../utils/envConfig.ts";

test('Get Email Password Form Elements', async({page})=>{
    await page.goto(envConfig.patientPortalUrl, { waitUntil: 'load', timeout: 20000 }).catch(() => {});
    
    // Click Email & Password tab
    await page.getByRole('tab', { name: 'Email & Password' }).click({ force: true });
    await page.waitForTimeout(1000);
    
    console.log("\n========== EMAIL & PASSWORD FORM ELEMENTS ==========");
    
    // Get the Email & Password panel (Panel 0)
    const emailPanel = page.locator('[role="tabpanel"]').first();
    
    // Get all inputs in the panel
    const inputs = await emailPanel.locator('input').all();
    console.log("\nInputs in Email & Password panel:");
    for (let i = 0; i < inputs.length; i++) {
        const type = await inputs[i].getAttribute('type');
        const placeholder = await inputs[i].getAttribute('placeholder');
        const name = await inputs[i].getAttribute('name');
        const id = await inputs[i].getAttribute('id');
        const ariaLabel = await inputs[i].getAttribute('aria-label');
        console.log(`  Input ${i}:`);
        console.log(`    - type: ${type}`);
        console.log(`    - placeholder: ${placeholder}`);
        console.log(`    - name: ${name}`);
        console.log(`    - id: ${id}`);
        console.log(`    - aria-label: ${ariaLabel}`);
    }
    
    // Get all buttons in the panel
    const buttons = await emailPanel.locator('button').all();
    console.log("\nButtons in Email & Password panel:");
    for (let b = 0; b < buttons.length; b++) {
        const text = await buttons[b].textContent();
        const type = await buttons[b].getAttribute('type');
        const visible = await buttons[b].isVisible().catch(() => false);
        console.log(`  Button ${b}: "${text?.trim()}" (type: ${type}, visible: ${visible})`);
    }
    
    // Try to find the selectors
    console.log("\n========== SUGGESTED SELECTORS ==========");
    console.log("Email input: input[type='email']");
    console.log("Password input: input[type='password']");
    console.log("Sign In button: button:has-text('Sign')");
    
    console.log("\n========== END ==========\n");
});
