
import { test, expect, Page } from '@playwright/test';

async function login(page: Page, username: string, password: string) {

  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill(username);

  await page.getByPlaceholder('Password').fill(password);

  await page.locator('#login-button').click();

  await expect(page).toHaveURL(/inventory/);

  await page.locator('#add-to-cart-sauce-labs-backpack').click();
}

test('Login with valid user', async ({ page }) => {

  await login(page, 'standard_user', 'secret_sauce');
});
//Swag Labs
//Sauce Labs Swag Labs app
test('Login and Add Product to the Cart',async({page})=>{
await page.goto('https://www.saucedemo.com/');
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
     await page.getByPlaceholder('Username').fill('standard_user') //entering the username using fill
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
     await page.locator('#login-button').click() //used to click on login button
     await expect(page.getByText('Products')).toBeVisible();
     //Add Product to the Cart
     await page.locator('#add-to-cart-sauce-labs-backpack').click();
     await expect(page.getByText('Remove')).toBeVisible();
     await page.locator('.shopping_cart_link').click();
     expect(await page.getByText('Checkout')).toBeEnabled();
     await page.getByText('Checkout').click();
     //entering the details
     await page.getByPlaceholder('First Name').fill('Allu Krishna')
     await page.getByPlaceholder('Last Name').fill('Aruna')
     await page.locator('#postalCode').fill('12121')
     await page.locator('#continue').click()
 
});
//Swag Labs
//Sauce Labs Swag Labs app
test ('Logine and Add Product to the Cart',async({page})=>{
await page.goto('https://www.saucedemo.com/');
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
     await page.getByPlaceholder('Username').fill('standard_user') //entering the username using fill
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
     await page.locator('#login-button').click() //used to click on login button
     await expect(page.getByText('Products')).toBeVisible();
 
     //Add Product to the Cart
     await page.locator('#add-to-cart-sauce-labs-backpack').click();
     await expect(page.getByText('Remove')).toBeVisible();
     await page.locator('.shopping_cart_link').click();
     expect(await page.getByText('Checkout')).toBeEnabled();
     await page.getByText('Checkout').click();
     //entering the details
     await page.getByPlaceholder('First Name').fill('Allu Krishna')
     await page.getByPlaceholder('Last Name').fill('Aruna')
     await page.locator('#postal-code').fill('12121')
     await page.locator('#continue').click()
     await page.getByText('Finish').click()
     await page.getByRole('heading',{name:'Thank you for your order!'})
 
});
//Swag Labs
//Sauce Labs Swag Labs app
 
 test('Logis  and Add Product to the Cart',async({page})=>{
await page.goto('https://www.saucedemo.com/');
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
     await page.getByPlaceholder('Username').fill('standard_user') //entering the username using fill
     await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
     await page.locator('#login-button').click() //used to click on login button
     await expect(page.getByText('Products')).toBeVisible();
 
     //Add Product to the Cart
     await page.locator('#add-to-cart-sauce-labs-backpack').click();
 
     await expect(page.getByText('Remove')).toBeVisible();
 
     await page.locator('.shopping_cart_link').click();
     expect(await page.getByText('Checkout')).toBeEnabled();
     await page.getByText('Checkout').click();
 
     //entering the details
     await page.getByPlaceholder('First Name').fill('Allu Krishna')
     await page.getByPlaceholder('Last Name').fill('Aruna')
     await page.locator('#postal-code').fill('12121')
 
     await page.locator('#continue').click()
 
     await page.getByText('Finish').click()
 
     await page.getByRole('heading',{name:'Thank you for your order!'})
 
});
//Swag Labs
//Sauce Labs Swag Labs app
 
 
test('Login and Logout', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Verify Swag Labs text
    await expect(page.getByText('Swag Labs')).toBeVisible();

    // Enter username
    await page.getByPlaceholder('Username').fill('standard_user');

    // Enter password
    await page.locator('#password').fill('secret_sauce');

    // Click login button
    await page.locator('#login-button').click();

    // Verify Products page
    await expect(page.getByText('Products')).toBeVisible();

    // Click hamburger menu
    await page.locator('#react-burger-menu-btn').click();

    // Click logout
    await page.locator('#logout_sidebar_link').click();

    // Verify logout successful
    await expect(page.locator('#login-button')).toBeVisible();

});

 
test('Count total number of products',async({page})=>{
       await page.goto('https://www.saucedemo.com/');
    // await expect(page).toHaveTitle(/saucedemo/);
 
     await expect(page.getByText('Swag Labs')).toBeVisible(); //verifing the Swag Labs Text
    await page.waitForTimeout(3000);
    await page.getByPlaceholder('Username').fill('standard_user') //entering the username using fill
    await page.waitForTimeout(3000);
    await page.locator('#password').fill('secret_sauce')      //entering the password using fill inside locator we have written id
    await page.waitForTimeout(3000);
    await page.locator('#login-button').click() //used to click on login button
    await page.waitForTimeout(3000);
    await expect(page.getByText('Products')).toBeVisible();
 
     const productNamescount=await page.locator('.inventory_item_name').count();
     console.log("Product name"+productNamescount);
     //verify the count
     expect(productNamescount).toBe(6);
});//
//Swag Labs
//Sauce Labs Swag Labs app
 
test('select dropdown values', async ({ page }) => {
  await login(page, 'standard_user', 'secret_sauce');
    await page.locator('.product_sort_container').selectOption('Name (A to Z)');
});
test.only('verify dyamic catalog spinner',async({page})=>{
 await login(page,'standard_user','secret_sauce')
 await page.getByText('Open Menu').click();
 await page.getByText('Dynamic Catalog').click();
 await page.getByText('Spinner').click();
await expect(page.locator('.dynamic_catalog_spinner_grid')).toBeHidden();
await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible(); 
});