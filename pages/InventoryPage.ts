
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { LogoutPage } from './logoutpage';
import { AddToCartPage } from './AddTocard';
test.beforeEach(async ({ page }) => {
    const loginpage = new LoginPage(page);

    await loginpage.goto();
    await loginpage.login("standard_user", "secret_sauce");
});

test('TC01 - Login and verify product page', async ({ page }) => {

    const loginpage = new LoginPage(page);
    await loginpage.loginverification();

});

test('TC02 - Verify Sauce Labs Backpack description', async ({ page }) => {
    const loginpage = new LoginPage(page);

    await loginpage.loginverification();

    await page.locator('.inventory_item_name').first().click();

    const text = await page.locator('[data-test="inventory-item-desc"]').textContent();
    console.log("Product Description:", text);
    await expect(page.locator('[data-test="inventory-item-desc"]')).toBeVisible();

});

// test('TC03 - Remove product from cart', async ({ page }) => {
//     const loginpage = new LoginPage(page);

//     await loginpage.loginverification();

//     await page.locator('#add-to-cart').click();

//     await page.locator('.shopping_cart_link').click();

//     await expect(page.locator('.cart_item')).toHaveCount(1);

//     await page.locator('#remove-sauce-labs-backpack').click();

//     await expect(page.locator('.cart_item')).toHaveCount(0);

// });
// test.only('TC04 - Sauce Labs Backpack', async ({ page }) => {

//     const loginpage = new LoginPage(page);

//     await loginpage.loginverification();

//     // 1. Backpack product select cheyyali
//     const product = page.locator('.inventory_item')
//         .filter({ hasText: 'Sauce Labs Backpack' });

//     // 2. Description print cheyyali
//     const text = await product.locator('.inventory_item_desc').innerText();
//     console.log('Description:', text);

//     // 3. Price print cheyyali
//     const price = await product.locator('.inventory_item_price').innerText();
//     console.log('Price:', price);

// });
// test.only('TC05 - alll links', async ({ page }) => {
// const loginpage = new LoginPage(page);
// await loginpage.loginverification();
// const text = await page.locator('//div[@class="inventory_item_name "]').allInnerTexts();
// console.log(text);

// });
test('Add and confirm Product',async({page})=>{
 const addProduct=new AddToCartPage(page);
 await addProduct.addtoCart();
 await addProduct.verifyCart();
 await addProduct.checkout();
 await addProduct.finishorder();

});

test.afterEach(async ({ page }) => {
    const logoutpage = new LogoutPage(page);
    await logoutpage.logoutfromapplication();
   
});
