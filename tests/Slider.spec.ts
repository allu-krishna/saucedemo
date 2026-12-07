
import { test, expect } from '@playwright/test';

test('Slider', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const slider = page.locator('.ui-slider');
    const handles = page.locator('.ui-slider-handle');

    await expect(slider).toBeVisible();
    await expect(handles).toHaveCount(2);

    // Move first handle
    const box = await slider.boundingBox();

    if (!box) throw new Error('Slider not found');

    await handles.nth(0).dragTo(slider, {
        targetPosition: {
            x: box.width * 0.2,
            y: box.height / 2
        }
    });

    // Move second handle
    await handles.nth(1).dragTo(slider, {
        targetPosition: {
            x: box.width * 0.8,
            y: box.height / 2
        }
    });

    console.log('Slider operation completed');

});
