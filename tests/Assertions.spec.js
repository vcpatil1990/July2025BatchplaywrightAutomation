const { test, expect } = require('@playwright/test')
test('assertion test', async ({ page }) => {
  
    await page.goto('https://demo.nopcommerce.com/register');
    await expect.soft(page).toHaveURL("https://demo.nopcommerce.com/register");
    await expect.soft(page).toHaveTitle("abc");

    const logo = await page.locator("//img[@alt='nopCommerce demo store']");
    await expect.soft(logo).toBeVisible();

    const searchbox = await page.locator("//input[@id='small-searchterms']");
    await expect.soft(searchbox).toBeEnabled();

    const male_radio_button = await page.locator("//input[@id='gender-male']");
    await male_radio_button.click();
    await expect.soft(male_radio_button).toBeChecked();
    const Newsletter = await page.locator("//input[@id='Newsletter']");
    await expect.soft(Newsletter).toBeChecked();

    const register_button = await page.locator("//button[@name='register-button']")
    await expect.soft(register_button).toHaveAttribute('name', 'register-button');
    await expect.soft(register_button).toBeEnabled();

    await expect.soft(register_button).toHaveText('Register');
    await expect.soft(register_button).toContainText('Regi');

    const email=await page.locator("//input[@id='Email']");
    await email.fill("abc@gmail.com");
    await expect.soft(email).toHaveValue("abc@gmail.com");

    // await page.goto("https://demo.nopcommerce.com/computers");

    // const options = await page.locator("//h2//a");
    // await expect(options).toHaveCount(3);




})