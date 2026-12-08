import {test,expect} from "@playwright/test";
test('dayanamic buttons', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const button = page.locator("//button");
await page.waitForTimeout(3000);
const startButton = page.locator("button.start");
const stopButton = page.locator("button.stop");
if (await startButton.isVisible()) {

    await startButton.click();
    console.log("START clicked");
await page.waitForTimeout(3000);
}

else if (await stopButton.isVisible()) {

    await stopButton.click();
    console.log("STOP clicked");

}

});

