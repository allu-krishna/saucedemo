import{test,expect} from '@playwright/test';
test('mouse hover',async({page} )=>{
    await page.goto('https://testautomationpractice.blogspot.com');
    await page.waitForTimeout(3000);

    await page.locator('//button[@class="dropbtn"]').scrollIntoViewIfNeeded
    // Mouse hover on Point Me button
    await page.getByRole('button', { name: 'Point Me' }).hover();
    // Click on Laptops
   page.getByRole('link', { name: 'Laptops' })

});