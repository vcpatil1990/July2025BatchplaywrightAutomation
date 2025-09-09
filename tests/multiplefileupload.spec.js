const { test, expect } = require('@playwright/test');

test('multiple file upload',async ({page})=>{

await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");

await page.waitForTimeout(4000);
expect(await page.locator("//input[@id='filesToUpload']").setInputFiles
 (['tests/uploadfiles/JavaScript notes.docx','tests/uploadfiles/July text.txt']))
await page.waitForTimeout(8000);

})
