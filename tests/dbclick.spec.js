const { test, expect } = require('@playwright/test');

test('double click',async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/#");
const copytext=await page.locator("//button[text()='Copy Text']");
await copytext.scrollIntoViewIfNeeded();
await page.waitForTimeout(2000);
await copytext.dblclick();
const field2=await page.locator("//input[@id='field2']");
await expect(field2).toHaveValue("Hello World!");
await page.waitForTimeout(5000);
})