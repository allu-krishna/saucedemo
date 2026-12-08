
import { test, expect } from '@playwright/test';

test('Drag and Drop', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');
await page.locator("//div[@id='HTML2']").scrollIntoViewIfNeeded
    // Source element
    const source = page.getByText('Drag me to my target', { exact: true });

    // Target element
    const target = page.locator('#droppable');
    // Drag and Drop
    await source.dragTo(target);
    // Verify successful drop
    await expect(target).toContainText('Dropped!');

});
