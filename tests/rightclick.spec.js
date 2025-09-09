const { test, expect } = require('@playwright/test');
test('mouse right click',async({page})=>{

await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");
const RCclick=await page.locator("//span[text()='right click me']");
await RCclick.click({button:'right'});
await page.waitForTimeout(5000);

})