import { test,expect } from "@playwright/test"

test('demo', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const text=await page.getByText('Automation Testing Practice');
    console.log(text);
    const Selenium=await page.getByText('For Selenium, Cypress & Playwright');
    console.log(text);

    await page.getByRole('textbox',{name:'Enter Name'}).fill('Krishna');
    await page.getByRole('textbox',{name:'Enter EMail'}).fill('allukrishna256@gmail.com');
    await page.getByPlaceholder('Enter Phone').fill('7815892505');
    await page.locator("//textarea[@id='textarea']").fill('penugolanu');
    await page.locator("//textarea[@id='textarea']").fill('penugolanu');
    await page.locator("//input[@id='male']").scrollIntoViewIfNeeded();
    await page.locator("//input[@id='male']").check();
    await page.locator("//input[@id='monday']").check();
    await page.locator("//select[@id='country']").selectOption('canada');
    await page.locator("//select[@id='country']").selectOption('canada');
    let selectedColors = await page.locator('#colors').inputValue();
    console.log(selectedColors);
    let animals = await page.locator('#animals option').allTextContents();
    console.log(animals);
// Start Date
await page.getByPlaceholder('Start Date').click();
await page.getByPlaceholder('Start Date').fill('11/10/2026');

// End Date
await page.getByPlaceholder('End Date').click();
await page.getByPlaceholder('End Date').fill('11/20/2026');

// Submit Date Range
// Click Date Picker 3 Submit button
await page.locator('.submit-btn').click();
await page.waitForTimeout(2000);
await page.locator('#singleFileInput').scrollIntoViewIfNeeded();

await page.locator('#singleFileInput').setInputFiles(
    'C:\\Users\\KRISHNA\\Pictures\\Screenshot_23-10-2026_215734_passbook.jpg'
);
//await page.locator("//input[@id='multipleFilesInput']").setInputFiles(
  //  ['C:\Users\KRISHNA\Downloads\ALLU_KRISHNA BABU_QA_Engineer (1) (1)',
    //'C:\Users\KRISHNA\Downloads\Screenshot_23-10-2026_215734_passbook.epfindia.gov.in']);
    await page.getByRole('heading', {
    name: 'Static Web Table'
}).scrollIntoViewIfNeeded();
    //table
    let table = page.locator("//table[@name='BookTable']");
    //total count
    let rows1 = await table.locator('tr').count();

console.log("Total Rows:", rows1);
//total coumns count
let columns = await table.locator('tr th').count();

console.log("Total Columns:", columns);
//all data print chayatam
let data = await table.locator('tr').allTextContents();

console.log(data);
//specific row data printchayatam
let row = await table.locator('tr').filter({
    hasText: 'Learn Java'
});

console.log(await row.innerText());
//specfic cell data print chayatam
let price = await table.locator('tr')
    .filter({ hasText: 'Learn Selenium' })
    .locator('td')
    .nth(3)
    .innerText();

console.log(price);
//allrows print chayatam
let rows2 = await page.locator("//table[@name='BookTable']//tr").count();

for (let i = 1; i < rows2; i++) {

    let columns = await page.locator("//table[@name='BookTable']//tr")
        .nth(i).locator('td').count();

    for (let j = 0; j < columns; j++) {

        let value = await page.locator("//table[@name='BookTable']//tr")
            .nth(i).locator('td').nth(j).innerText();

        console.log(value);
    }
}
//All rows and columns data print cheyyadam
let rows3 = await page.locator("//table[@name='BookTable']//tr").count();

for (let i = 1; i < rows3; i++) {

    let columns = await page.locator("//table[@name='BookTable']//tr")
        .nth(i).locator('td').count();

    for (let j = 0; j < columns; j++) {

        let value = await page.locator("//table[@name='BookTable']//tr")
            .nth(i).locator('td').nth(j).innerText();

        console.log(value);
    }
}
//8. Specific author books print cheyyadam
let rows = page.locator("//table[@name='BookTable']//tr");

let count = await rows.count();

for (let i = 1; i < count; i++) {

    let author = await rows.nth(i).locator('td').nth(1).innerText();

    if (author === 'Mukesh') {
        let book = await rows.nth(i).locator('td').nth(0).innerText();

        console.log(book);

//dynamic buttons
await page.locator("//button[@name='start']").click();
await page.locator("//button[@name='stop']").click();




    }}})

