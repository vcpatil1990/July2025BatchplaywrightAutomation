const { expect } = require('@playwright/test');
exports.HomePage =
    class HomePage {
        constructor(page) {
            this.page = page;
            this.headers = "//div[@id='menu-primary']//li";
            this.heading = page.locator("//h1[text()='Logged In Successfully']");
        }
        async checkHeaders() {
            const headeroptions = await this.page.$$(this.headers);
            for (const header of headeroptions) {
                console.log(await header.textContent());
            }
        }

        async CheckHeading(expectedText) {
            await expect(this.heading).toHaveText(expectedText);
            
        }
    }