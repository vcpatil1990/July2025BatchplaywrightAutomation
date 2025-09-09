const { test, expect } = require('@playwright/test')

test.only('test 1', async ({ page }) => {
  console.log("this is test 1");

})
test.skip('test 2', async ({ page }) => {
  console.log("this is test 2");

})
test('test 3', async ({ page }) => {
  test.fail();
  console.log("this is test 3");

})
test('test 4', async ({ page }) => {

  test.fixme();
  console.log("this is test 4");

})
test('test 5', async ({ page }) => {

  //test.slow();
  await page.goto('https://www.amazon.in/');
  console.log("this is test 5");

})
