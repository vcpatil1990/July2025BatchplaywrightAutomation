const { test, expect } = require('@playwright/test')

test('test 1', async ({ page }) => {
    await page.goto("https://www.makemytrip.com/");
    await expect(page).toHaveTitle("MakeMyTrip - #1 Travel Website 50% OFF on Hotels, Flights & Holiday")
})
test('test 2', async ({ page }) => {
    await page.goto("https://www.amazon.in/");
    await expect(page).toHaveTitle("Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in")

})
test('test 3', async ({ page }) => {
    await page.goto("https://www.redbus.in/");
    await expect(page).toHaveTitle("Bus Ticket Booking Online at Cheapest Price with Top Bus Operators- redBus")

})

test('test 4', async ({ page }) => {
    await page.goto("https://www.flipkart.com/");
    await expect(page).toHaveTitle("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!")

})