
import { test, expect } from '@playwright/test';

test('new tabs', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const newTabButton = page.locator('button[onclick="myFunction()"]');

    await newTabButton.scrollIntoViewIfNeeded();

    const [newTab] = await Promise.all([
        page.waitForEvent('popup'),
        newTabButton.click()
    ]);

    await newTab.waitForLoadState('domcontentloaded');

    console.log('URL:', newTab.url());
    console.log('Title:', await newTab.title());

});
