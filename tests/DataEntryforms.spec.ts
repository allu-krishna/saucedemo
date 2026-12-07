
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
 await page.waitForTimeout(3000);
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Enter Name
    await page.locator('#name').fill('Test Automation');
 await page.waitForTimeout(3000);

    // Enter Email
    await page.locator("input[placeholder='Enter EMail']")
        .fill('abcd@gmail.com');
 await page.waitForTimeout(3000);

    // Enter Phone
    await page.locator("input[placeholder='Enter Phone']")
        .fill('8904392121');
 await page.waitForTimeout(3000);

    // Enter Address
    await page.locator("//label[text()='Address:']/following-sibling::textarea")
        .fill('Main Road, Main Street, India, Country');

    // Select Male checkbox
    const maleCheckbox = page.locator('#male');
    await maleCheckbox.check();
    await expect(maleCheckbox).toBeChecked();

    // Verify Female checkbox is not selected
    const femaleCheckbox = page.locator('#female');
    await expect(femaleCheckbox).not.toBeChecked();

});

// Test 1: Select Country and Color
test('Select options under dropdown country and color', async ({ page }) => {

    await page.locator('#colors').scrollIntoViewIfNeeded();

    await page.locator('#country').selectOption('brazil');
    await expect(page.locator('#country')).toHaveValue('brazil');

    await page.locator('#colors').selectOption('white');

});

// Test 2: Dynamic START and STOP button
test('dynamic start and stop button', async ({ page }) => {
 await page.waitForTimeout(3000);

    const startButton = page.getByRole('button', { name: 'START' });
    const stopButton = page.getByRole('button', { name: 'STOP' });
    console.log(startButton);
        console.log(stopButton);


    // Verify START button
    await expect(startButton).toBeVisible();
    await expect(startButton).toBeEnabled();

    // Click START
    await startButton.click();

    // Verify STOP button
    await expect(stopButton).toBeVisible();
    await expect(stopButton).toBeEnabled();

    // Click STOP
    await stopButton.click();

    // Verify START button appears again
    await expect(startButton).toBeVisible();

});


test.only('demo', async ({ page }) => {
    

});
