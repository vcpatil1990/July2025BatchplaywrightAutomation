const { test, expect } = require('@playwright/test');
test('Frame Handling',async({page})=>{

await page.goto("https://ui.vision/demo/webtest/frames/");
await page.waitForTimeout(4000);

const all_frames=await page.frames();
console.log("number of frames are =",all_frames.length);
//Handle frame with url
const frame4=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_4.html'});
await frame4.fill("//input[@name='mytext4']","Hi team Pune");

//Handle frame with name and Locator
const frame2=await page.frameLocator("//frame[@src='frame_2.html']")
await frame2.locator("//input[@name='mytext2']").fill("Hi automation team ");

await page.waitForTimeout(6000);
})