import {test} from '@playwright/test';
import {envConfig} from "../utils/envConfig.ts";

test('Deep Dive: Patient Login Form Discovery', async({page})=>{
    await page.goto(envConfig.patientPortalUrl, { waitUntil: 'load', timeout: 20000 }).catch(() => {});
    
    console.log("\n========== DEEP DIVE DISCOVERY ==========");
    console.log("URL:", page.url());
    
    // Get all tab panels and their content
    const panels = await page.locator('[role="tabpanel"]').all();
    console.log("\nAnalyzing", panels.length, "tab panels:");
    
    for (let p = 0; p < panels.length; p++) {
        const panel = panels[p];
        const isHidden = await panel.evaluate(el => window.getComputedStyle(el).display === 'none' || el.getAttribute('hidden') !== null);
        const ariaHidden = await panel.getAttribute('aria-hidden');
        const dataState = await panel.getAttribute('data-state');
        const panelId = await panel.getAttribute('id');
        const panelContent = await panel.textContent();
        
        console.log(`\n  Panel ${p}:`);
        console.log(`    - id: ${panelId}`);
        console.log(`    - display: none? ${isHidden}`);
        console.log(`    - aria-hidden: ${ariaHidden}`);
        console.log(`    - data-state: ${dataState}`);
        console.log(`    - content preview: ${panelContent?.substring(0, 100)}`);
        
        // Find all inputs in this panel
        const panelInputs = await panel.locator('input').all();
        console.log(`    - inputs in this panel: ${panelInputs.length}`);
        for (let i = 0; i < panelInputs.length; i++) {
            const placeholder = await panelInputs[i].getAttribute('placeholder');
            const type = await panelInputs[i].getAttribute('type');
            console.log(`      - input ${i}: type="${type}", placeholder="${placeholder}"`);
        }
        
        // Find all buttons in this panel
        const panelButtons = await panel.locator('button').all();
        console.log(`    - buttons in this panel: ${panelButtons.length}`);
        for (let b = 0; b < panelButtons.length; b++) {
            const text = await panelButtons[b].textContent();
            const visible = await panelButtons[b].isVisible().catch(() => false);
            if (text && visible) {
                console.log(`      - button: "${text.trim()}"`);
            }
        }
    }
    
    // Try clicking Email & Password using different methods
    console.log("\n\nTrying different click methods on Email & Password tab...");
    
    // Method 1: Using getByRole
    try {
        await page.getByRole('tab', { name: 'Email & Password' }).click({ force: true });
        console.log("✓ Click successful using getByRole");
        await page.waitForTimeout(1000);
    } catch (e) {
        console.log("✗ Click failed using getByRole:", e.message);
    }
    
    // Check tab selection after click
    const tabsAfter = await page.locator('[role="tab"]').all();
    for (let i = 0; i < tabsAfter.length; i++) {
        const text = await tabsAfter[i].textContent();
        const selected = await tabsAfter[i].getAttribute('aria-selected');
        console.log(`  Tab ${i} after click: "${text}" (selected: ${selected})`);
    }
    
    // Re-check panels after click
    console.log("\n\nRe-checking panels after click:");
    const panelsAfter = await page.locator('[role="tabpanel"]').all();
    for (let p = 0; p < panelsAfter.length; p++) {
        const dataState = await panelsAfter[p].getAttribute('data-state');
        const inputs = await panelsAfter[p].locator('input').all();
        const buttons = await panelsAfter[p].locator('button').all();
        console.log(`  Panel ${p}: data-state="${dataState}", inputs=${inputs.length}, buttons=${buttons.length}`);
    }
    
    console.log("\n========== END DEEP DIVE ==========\n");
});
