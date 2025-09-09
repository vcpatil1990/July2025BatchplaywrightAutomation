const { test, expect } = require('@playwright/test')

test('amazon page screenshot', async ({ page }) => {
    await page.goto("https://www.amazon.in/");
    await page.screenshot({ path: 'tests/screenshot/' + 'Homepage.png' });
})

//......................................................................................
test('amazon Full page screenshot', async ({ page }) => {
    await page.goto("https://www.amazon.in/");
    await page.screenshot({ path: 'tests/screenshot/' + 'Fullpage.png', fullPage: true });
})
//..............................................................................

test('amazon Element screenshot', async ({ page }) => {
    await page.goto("https://www.amazon.in/");
    await page.waitForTimeout(3000);
    const element = await page.locator("//h2[text()='Revamp your home in style']");
    await element.screenshot({ path: 'tests/screenshot/' + 'element.png' });
    await page.waitForTimeout(2000);
})