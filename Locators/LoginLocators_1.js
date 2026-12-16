class LoginLocators {
    constructor(page) {

        this.page = page;
        this.userName = page.locator("#user-name")
        this.pwd = page.locator("#password")
        this.loginButton = page.locator("#login-button")
    }
}

module.exports = { LoginLocators }