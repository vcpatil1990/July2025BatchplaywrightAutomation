const { test, expect } = require('@playwright/test')

test('test1@sanity', async ({ page }) => {
  console.log("this is test 1");

})
test('test2@sanity', async ({ page }) => {
  console.log("this is test 2");

})
test('test3@smoke', async ({ page }) => {
  console.log("this is test 3");
})
test('test4@smoke', async ({ page }) => {
  console.log("this is test 4");

})
test('test5@sanity@reg', async ({ page }) => {
  console.log("this is test 5");
})