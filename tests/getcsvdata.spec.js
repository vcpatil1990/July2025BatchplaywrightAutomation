const { test, expect } = require('@playwright/test');
import fs from "fs";
import { parse } from "csv-parse/sync";

const records = parse(fs.readFileSync("tests/testdata/testdata1.csv"), {
    columns: true,
    skip_empty_lines: true,
    // delimiter:";"
})
for (const record of records) {
    test('Get data from CSV '+record.id, async ({ page }) => {
        console.log(records);
        await page.goto("https://practicetestautomation.com/practice-test-login/");
        await page.locator("//input[@name='username']").fill(record.Username);
        await page.waitForTimeout(4000);
        await page.locator("//input[@name='password']").fill(record.Password);
        await page.waitForTimeout(3000);
        await page.click("//button[@id='submit']")
        await page.waitForTimeout(3000);
    })
}