const { test, expect } = require('@playwright/test')

test('scroll', async ({ page }) => {

    await page.goto("https://practicetestautomation.com/practice-test-login/");
    //await page.pause();
    await page.waitForTimeout(4000);
    await page.evaluate(() => {
        window.scrollBy(0, 500);
    })
    await page.waitForTimeout(4000);
    await page.evaluate(() => {
        window.scrollBy(0, -300);
    })
    await page.waitForTimeout(4000);
    const submitbutton = page.locator("//button[text()='Submit']");
    await submitbutton.scrollIntoViewIfNeeded();

    await page.waitForTimeout(4000);
})





