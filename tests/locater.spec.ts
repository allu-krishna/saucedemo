import { test, expect } from '@playwright/test';

test('Locators', async ({ page }) => {
await page.waitForTimeout(2000);
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Assertion
    await expect(page.getByText('Data Entry Form')).toBeVisible();

    // Textbox
    await page.getByPlaceholder('Enter Name').fill('Krishna');

    // Phone
    await page.locator('//input[@id="phone"]').fill('7815892505');

    // Email
    await page.getByPlaceholder('Enter EMail').fill('krishna@gmail.com');

    // Textarea
    await page.locator('//textarea[@id="textarea"]').fill('penugolanu');

    // Radio button
    await page.locator('//input[@id="male"]').check();

    // Checkbox
    await page.locator('//input[@id="sunday"]').check();

});