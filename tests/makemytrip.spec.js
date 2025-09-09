const { test, expect } = require('@playwright/test')
test('Make my trip', async ({ page }) => {

    await page.goto("https://www.makemytrip.com/");
    await page.waitForTimeout(3000);
    await page.locator("//span[@data-cy='closeModal']").click();
    await page.waitForTimeout(3000);
    await page.locator("//input[@data-cy='fromCity']").click();
    await page.waitForTimeout(3000);
    const options = await page.$$("//ul/li[@role='option']//p[@class='font14 appendBottom5 blackText']")
    for (let towns of options) {
        const value = await towns.textContent();
        console.log(value);
    }
    await page.waitForTimeout(4000);
})