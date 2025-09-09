const { test, expect } = require('@playwright/test');

test('Date Picker', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(4000);
    const year = "2012";
    const month = "December";
    const date = "18";
    const datepicker1 = page.locator("//p[text()='Date Picker 1 (mm/dd/yyyy): ']");
    await datepicker1.scrollIntoViewIfNeeded();
    await page.click("//input[@id='datepicker']");
    while (true) {
        const presentyear = await page.locator("//span[@class='ui-datepicker-year']").textContent();
        const presentmonth = await page.locator("//span[@class='ui-datepicker-month']").textContent();
        if (presentyear == year && presentmonth == month) {
            break;
        }
        //await page.locator("//a[@title='Next']").click();
        await page.locator("//a[@title='Prev']").click();
    }
    await page.waitForTimeout(4000);
    const dates = await page.$$("//a[@class='ui-state-default']");
    for (const dt of dates) {
        if (await dt.textContent() == date) {
            await dt.click();
            break;
        }}
    await page.waitForTimeout(5000);
})