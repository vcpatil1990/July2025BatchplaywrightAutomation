
const { test, expect } = require('@playwright/test');

test('Simple Alert Box', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.waitForTimeout(4000);
    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain("I am an alert box!");
        await page.waitForTimeout(4000);
        await dialog.accept();
    })
    await page.waitForTimeout(4000);
    const alertbox = await page.locator("//button[@id='alertBtn']");
    await alertbox.click();
    await page.waitForTimeout(4000);
})


test('Prompt Alert Box', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain("Please enter your name:");
        expect(dialog.defaultValue()).toContain("Harry Potter");
        await page.waitForTimeout(4000);
        await dialog.accept("Hi team");
    })
    await page.waitForTimeout(4000);
    await page.click("//button[@id='promptBtn']");
    await expect(page.locator("//p[@id='demo']")).toHaveText("Hello Hi team! How are you today?");
    await page.waitForTimeout(4000);
})



test.only('Confirmation Alert Box', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(4000);
    page.on('dialog', async dialog => {
        //expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain("Press a button!");
        await page.waitForTimeout(4000);
        //await dialog.accept();
        await dialog.dismiss();
    })
    await page.waitForTimeout(4000);
    await page.click("//button[@id='confirmBtn']");
    await expect(page.locator("//p[@id='demo']")).toHaveText("You pressed Cancel!");
    await page.waitForTimeout(4000);
})
