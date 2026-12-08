import { test, expect } from '@playwright/test';

test('Double Click', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Double click on button
    await page.getByRole('button', { name: 'Copy Text' }).dblclick();

    // Verify Field2 value
    await expect(page.locator('#field2')).toHaveValue('Hello World!');

});