const { test, expect } = require('@playwright/test')
test('Login test', async ({ page }) => {

    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")
    await expect(page).toHaveTitle("Test Login | Practice Test Automation")
    await page.locator("//input[@name='username']").fill("student");
    await page.waitForTimeout(4000);
    await page.locator("//input[@name='password']").fill("Password123");
    await page.waitForTimeout(4000);
    await page.locator("//button[@id='submit']").click();
    await page.waitForTimeout(4000);
    

    
})