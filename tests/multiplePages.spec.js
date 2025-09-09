const { test, expect,chromium} = require('@playwright/test');

test('Handle Multiple Pages/Windows',async({page})=>{
const browser=await chromium.launch();
const context=await browser.newContext();
const page1=await context.newPage();

await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
await expect(page1).toHaveTitle('OrangeHRM');
const pagePromise=context.waitForEvent('page');
await page1.locator("//a[text()='OrangeHRM, Inc']").click();

const newPage =await pagePromise;
await expect(newPage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM');

await page1.locator("//input[@name='username']").fill("Admin");
await page1.waitForTimeout(3000);
await page1.locator("//input[@name='password']").fill("admin123");
await page1.waitForTimeout(3000);
await page1.locator("//button[@type='submit']").click();
await page1.waitForTimeout(4000);
await newPage.waitForTimeout(4000);
await browser.close();
})

