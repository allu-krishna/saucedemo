
import { test, expect } from '@playwright/test';

test('LATEST TEST', async ({ page }) => {
    console.log('KRISHNA NEW CODE RUNNING');

    await page.goto('https://www.google.com/');

    await expect(page).toHaveTitle(/Google/);
});
