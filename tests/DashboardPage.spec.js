const { test, expect } = require('@playwright/test')
let { DashboardPage } = require('../Pages/DashboardPage.js');
let { LoginPage } = require('../Pages/LoginPage.js')
let { BASE_URL, USERNAME, PASSWORD } = require('../Utils/envConfig.js');

test.describe('dashboard page validations', () => {

    // const lp1 = new LoginPage();
    // const dp1 = new DashboardPage();

    let lp1;
    let dp1;

    test.beforeEach(async ({ page }) => {
        lp1 = new LoginPage(page);
        dp1 = new DashboardPage(page);

        await page.goto(BASE_URL);
        await lp1.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html/Engineer B")


    })

    test("validate logout functionality", async ({ page }) => {


        await dp1.logout();
        await expect(page.locator(LoginPage.loginButton)).toBeVisible();
        await page.waitForTimeout(2000);


    })

    test('validate About page and navigate back', async ({ page }) => {
        await dp1.openAboutPage();
        console.log("About page is get opened....");
        await page.goBack();
         await page.waitForTimeout(5000);
        await expect(page.locator(dp1.settingIcon)).toBeVisible();

        await page.waitForTimeout(10000);


    })

    test('validtate product details', async({page})=>
    {
        await dp1.validateAllProductsDisplayed();
      //  await dp1.addFirstProductToCart();
        await dp1.addAllProductsToCart();

        await page.waitForTimeout(5000);


    })
})