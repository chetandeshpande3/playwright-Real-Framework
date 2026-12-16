let { test, expect } = require('@playwright/test')
let { LoginPage } = require('../Pages/LoginPage.js')
let { BASE_URL, USERNAME, PASSWORD } = require('../Utils/envConfig.js');



test('login functionality ', async ({ page }) => {

    const lp1 = new LoginPage(page);
    await page.goto(BASE_URL);
    await lp1.login(USERNAME, PASSWORD);

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

    await page.waitForTimeout(2000);

   // await lp1.logout();



})