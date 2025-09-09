const { test, expect } = require('@playwright/test');

test('mouse hover',async({page})=>{

await page.goto("https://www.flipkart.com/");
await page.waitForTimeout(3000);
const Electronics=await page.locator("//span[text()='Electronics']");
await Electronics.hover();
await page.waitForTimeout(4000);
await page.locator("//a[text()='Laptop and Desktop']").click();
await page.waitForTimeout(5000);

})