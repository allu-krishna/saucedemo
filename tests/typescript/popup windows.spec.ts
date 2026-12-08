import{test,expect} from 'playwright/test';
test('newtabs', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator("//button[@id='PopUp']").scrollIntoViewIfNeeded();
    await page.pause();
    await page.waitForTimeout(5000);
    const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.locator('#PopUp').click()
]);

await popup.waitForLoadState();

console.log(await popup.url());
console.log(await popup.title());


})