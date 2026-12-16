//let { LoginLocators } = require("../Locators/LoginLocators_1.js");
//let { Page } = require('@playwright/test')

class LoginPage {
    constructor(page) {
        this.page = page;
        this.userName = page.locator("#user-name");
        this.pwd = page.locator("#password")
        this.loginButton = page.locator("#login-button");



    }


    async login(username, password) {
        await this.userName.fill(username);
        await this.pwd.fill(password);
        await this.loginButton.click();

    }



}

module.exports = { LoginPage }