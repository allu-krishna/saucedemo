import{test,expect} from '@playwright/test';
test('Demopracticing', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(2000);
    await page.locator('//input[@id="name"]').fill('krishna');
    await page.locator('//input[@id="email"]').fill('abcd@gamil.com');
    await page.waitForTimeout(2000);
    await page.locator('//input[@id="phone"]').fill('7815892505');
    await page.waitForTimeout(2000);
    await page.locator('//textarea[@id="textarea"]').fill('penugolanu');
    await page.waitForTimeout(2000);
     await page.locator('//input[@id="male"]').check();
     await page.waitForTimeout(2000);

    await page.locator('#country').selectOption('usa');
    await page.waitForTimeout(2000);
     await page.locator('#colors').selectOption('1');
     await page.waitForTimeout(2000);
      await page.locator('#country').fill('usa');
      await page.waitForTimeout(2000);
      await page.locator('//select[@id="animals"]').selectOption('1');
});
    
    
