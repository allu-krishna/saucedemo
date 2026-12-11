
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { LogoutPage } from './logoutpage';
import { AddToCartPage } from './AddTocard';
import * as allure from 'allure-js-commons';

// Login before every test
test.beforeEach(async ({ page }) => {
    const loginpage = new LoginPage(page);

    await loginpage.goto();
    await loginpage.login("standard_user", "secret_sauce");
});

// TC01 - Login Verification
test('TC01 - Login and verify product page', async ({ page }) => {

    await allure.feature('Login');
    await allure.story('Successful Login');
    await allure.severity('critical');
    await allure.description('Verify user can successfully login and navigate to the products page.');

    const loginpage = new LoginPage(page);
    await loginpage.loginverification();
});

// TC02 - Product Description
test('TC02 - Verify Sauce Labs Backpack description', async ({ page }) => {

    await allure.feature('Product');
    await allure.story('Product Description');
    await allure.severity('normal');
    await allure.description('Verify Sauce Labs Backpack product description.');

    const loginpage = new LoginPage(page);
    await loginpage.loginverification();

    await page.locator('.inventory_item_name').first().click();

    const text = await page.locator('[data-test="inventory-item-desc"]').textContent();

    console.log("Product Description:", text);

    await expect(page.locator('[data-test="inventory-item-desc"]')).toBeVisible();
});

// TC03 - Add Product and Checkout
test('TC03 - Add and confirm Product', async ({ page }) => {

    await allure.feature('Shopping Cart');
    await allure.story('Add Product and Checkout');
    await allure.severity('critical');
    await allure.description('Verify user can add a product to cart and complete checkout.');

    const addProduct = new AddToCartPage(page);

    await addProduct.addtoCart();
    await addProduct.verifyCart();
    await addProduct.checkout();
    await addProduct.finishorder();
});

// Logout after every test
test.afterEach(async ({ page }) => {

    const logoutpage = new LogoutPage(page);

    await logoutpage.logoutfromapplication();
});
