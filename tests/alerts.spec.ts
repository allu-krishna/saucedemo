
import { test, expect } from '@playwright/test';

test('All Alerts Handling', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com');
    await page.pause();

    await page.locator('alertBtn').scrollIntoViewIfNeeded
    // 1. Simple Alert
    page.once('dialog', async dialog => {

        console.log("Simple Alert:", dialog.message());
        await dialog.accept();

    });

    await page.locator('#alertBtn').click();
    // 2. Prompt Alert
    page.once('dialog', async dialog => {

        console.log("Prompt Alert:", dialog.message());
        await dialog.accept("Krishna");

    });
    await page.locator('#promptBtn').click();


    // 3. Confirmation Alert
    page.once('dialog', async dialog => {
        console.log("Confirmation Alert:", dialog.message());
        await dialog.dismiss();

    });

    await page.locator('#confirmBtn').click();

});
