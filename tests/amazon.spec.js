const { test, expect } = require('@playwright/test')
test('amazon search box', async ({ page }) => {

    await page.goto("https://www.amazon.in/");
    await page.locator("//input[@placeholder='Search Amazon.in']").fill("TV under 15000");
    await page.waitForTimeout(3000);
    const options = await page.$$("//div[@role='row']")
    for (let item of options) {
       const value = await item.textContent();
        console.log(value);
    }
    await page.waitForTimeout(5000);
})