const { test, expect } = require('@playwright/test');
import { LoginPage } from '../Pages/LoginPage';
import { HomePage } from '../Pages/HomePage';
test("First POM Test", async ({ page }) => {
    //Loginpage--------------------------------------------------
    const login = new LoginPage(page);
    await login.gotologinpage();
    await login.login("student", "Password123");
    await page.waitForTimeout(4000);
    //Homepage--------------------------------------------------
    const Home = new HomePage(page);
    await Home.checkHeaders();
    await Home.CheckHeading("Logged In Successfully");
    await page.waitForTimeout(4000);
})
