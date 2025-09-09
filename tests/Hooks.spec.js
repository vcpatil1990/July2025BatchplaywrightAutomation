const { test, expect } = require('@playwright/test');
let page;
test.beforeEach(async({browser})=>{
   page=await browser.newPage();
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")
    await expect(page).toHaveTitle("Test Login | Practice Test Automation")
    await page.locator("//input[@name='username']").fill("student");
    await page.waitForTimeout(4000);
    await page.locator("//input[@name='password']").fill("Password123");
    await page.waitForTimeout(4000);
    await page.locator("//button[@id='submit']").click();
    await page.waitForTimeout(4000);
  
})
test.afterEach(async({browser})=>{
  await page.locator("//a[text()='Log out']").click();
    
})
test('Hooks test 1',async({})=>{
  const text=await page.locator("//h1[text()='Logged In Successfully']").textContent();
  await expect.soft(text).toHaveText('Logged In Successfully');

})
test('Hooks test 2',async({})=>{
 const text=await page.locator("//p/strong[text()='Congratulations student. You successfully logged in!']").textContent();
  await expect.soft(text).toHaveText('Congratulations student. You successfully logged in!');
    
})