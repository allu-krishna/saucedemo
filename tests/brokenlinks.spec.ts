
import { test, expect } from '@playwright/test';

test('Broken Links', async ({ page, request }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const links = page.locator('a[href]');
    const count = await links.count();

    for (let i = 0; i < count; i++) {

        const href = await links.nth(i).getAttribute('href');

        if (!href || href.startsWith('#') || href.startsWith('javascript:')) {
            continue;
        }

        const url = new URL(href, page.url()).href;

        try {

            const response = await request.get(url, {
                timeout: 15000,
                failOnStatusCode: false
            });

            console.log('URL:', url);
            console.log('Status:', response.status());

            if (response.status() >= 400) {
                console.log('Broken Link:', url);
            }

        } catch (error) {
            console.log('Request Failed:', url);
            console.log('Error:', error);
        }
    }
});
