import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const filePath = path.resolve(
    __dirname,
    'test-data',
    'users.json'
);

const data = fs.readFileSync(filePath, 'utf-8');
const users = JSON.parse(data);

test('Login test with multiple users', async ({ page }) => {

    await page.goto('https://your-own-demo-login-page.com');

    for (const user of users) {

        console.log('Username:', user.username);

        // Use your own demo login page selectors here
        await page.locator('#username').fill(user.username);
        await page.locator('#password').fill(user.password);

        await page.locator('#login').click();

        console.log('Login test completed');

    }

});