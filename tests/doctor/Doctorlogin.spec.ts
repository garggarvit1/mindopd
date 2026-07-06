import {test, expect} from '@playwright/test';   //test use for write test case and expect use for validation
import {LoginPage} from "../../pages/doctor/DoctorLoginPage";
import {envConfig} from "../../utils/envConfig.js";

test('Login to athena with valid credentials',async({page,browser})=>{   //page represnt browser page  async playwrite commands are asynchronus
    const loginPage = new LoginPage(page);

    await page.goto(envConfig.baseUrl);            //await use to wait until current step is execute
    
    await loginPage.login(envConfig.username, envConfig.password);

    await expect(page).toHaveURL(envConfig.baseUrl);
    await page.waitForTimeout(5000);  // Wait for 5 seconds to ensure the page has loaded
});
