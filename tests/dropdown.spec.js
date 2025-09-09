const { test, expect } = require('@playwright/test')

test('Handling dropdown ', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(2000);
    const Country = page.locator("//label[text()='Country:']");
    await Country.scrollIntoViewIfNeeded();
    await page.locator("//select[@id='country']").selectOption({ label: 'Brazil' });
    await page.waitForTimeout(4000);
    await page.locator("//select[@id='country']").selectOption("India");
    await page.waitForTimeout(4000);
    await page.locator("//select[@id='country']").selectOption({value:'france'});
    await page.waitForTimeout(4000);
    await page.locator("//select[@id='country']").selectOption({index:3});
    await page.waitForTimeout(4000);
    await page.selectOption("//select[@id='country']","China");
    await page.waitForTimeout(4000);
    const content = await page.locator("//select[@id='country']").textContent();
    await expect(content.includes("abc")).toBeFalsy();
    await page.waitForTimeout(4000);
    const options = await page.$$("//select[@id='country']/option")
    console.log("number of options= " + options.length);
    let status = false;
    for (const option of options) {
        let value = await option.textContent();
        if (value.includes("Canada")) {
            status = true;
            break;    }
    }
})