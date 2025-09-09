const { test, expect } = require('@playwright/test')
test('Multiselectable dropdown', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(4000);
    await page.selectOption("//select[@id='colors']",['Blue','Red','Green']);
    await page.waitForTimeout(4000);
    const options=await page.locator("//select[@id='colors']/option");
    await expect(options).toHaveCount(7);
    await page.waitForTimeout(4000);
    const items=await page.$$("//select[@id='colors']/option");
    console.log("number of options are =",items.length);
     
    const content=await page.locator("//select[@id='colors']").textContent();
    await expect(content.includes("Green")).toBeTruthy();
    await page.waitForTimeout(4000);

})