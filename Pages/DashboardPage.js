class DashboardPage {
    constructor(page) {

        this.page = page;
        this.appLogo = page.locator(".app_logo");
        this.AboutLink = page.locator("#about_sidebar_link");
        this.settingIcon = page.locator("#react-burger-menu-btn");
        this.logout2 = page.locator("#logout_sidebar_link");


        this.productNames = page.locator(".inventory_item_label .inventory_item_name");
        this.productDescription = page.locator(".inventory_item_label .inventory_item_desc");
        this.priceTag = page.locator(".pricebar .inventory_item_price")
        this.AddToCartButtons = page.locator(".inventory_item_description button")

        this.shoppingCartLink = page.locator(".shopping_cart_link");


        // this.AddToCartButtons= page.locator(".btn.btn_small.btn_inventory")// check it 








    }

    async logout() {
        await this.settingIcon.click();
        await this.logout2.click();
    }

    async openAboutPage() {
        await this.settingIcon.click();
        await this.AboutLink.click();

    }


    async validateAllProductsDisplayed() {
        await this.productNames.first().waitFor();
        const names = await this.productNames.allTextContents();
        console.log(names);

        await this.productDescription.first().waitFor();
        const discription1 = await this.productDescription.allTextContents();
        const discription2 = await this.productDescription.count();
        // console.log(discription);

        await this.priceTag.first().waitFor();
        const price = await this.priceTag.allTextContents();
        console.log(price)

        await this.AddToCartButtons.first().waitFor();
        const cartButton = await this.AddToCartButtons.count();
        console.log(cartButton);


        if (await this.productNames.length === 0)
            throw new Error("No products found....")

        if (this.productNames.length !== discription2.length || this.productNames.length !== this.priceTag.length || this.productNames.length !== this.AddToCartButtons.length) {
            throw new Error("mismatch between the product details......")
        }

    }
    //OR execute below code and see difference

    // async validateAllProductsDisplayed() {
    //     await this.productNames.first().waitFor();
    //     const names = await this.productNames.allTextContents();
    //     console.log(names);

    //     await this.productDescription.first().waitFor();
    //     const discription1 = await this.productDescription.allTextContents();
    //     const discription2 = await this.productDescription.count();
    //     // console.log(discription);

    //     await this.priceTag.first().waitFor();
    //     const price = await this.priceTag.allTextContents();
    //     console.log(price)

    //     await this.AddToCartButtons.first().waitFor();
    //     const cartButton = await this.AddToCartButtons.count();
    //     console.log(cartButton);


    //     if (await names.length === 0)
    //         throw new Error("No products found....")

    //     if (this.productNames.length !== discription2.length || this.productNames.length !== this.priceTag.length || this.productNames.length !== this.AddToCartButtons.length) {
    //         throw new Error("mismatch between the product details......")
    //     }

    // }

    async addFirstProductToCart() {
        await this.AddToCartButtons.first().click();

    }


    async addAllProductsToCart() {

        let btn = await this.AddToCartButtons.all();
        for (let add of btn) {
            await add.click();
        }

        //     let CartB = this.page.locator(".inventory_item_description button")
        //     let cnt = CartB.count();

        //     //        let buttons = this.page.locator(".inventory_item_description button")
        //     //      let b1 = await buttons.count();
        //     await CartB.all();
        //     // for (let p of AddToCartButtons) {
        //     //     await p.click()
        //     // }
        //     for (let i = 0; i <= cnt; i++) {
        //         await CartB.nth(i).click();
        //         await this.page.waitForTimeOut(5000);

        //     }

        //     console.log("clicked....");
        //   //  await this.shoppingCartLink.click();


    }

    async addSpecificProductsToCart(products) {

        const addProducts = await this.productNames();
        let count = await addProducts.count();


        for (let i = 0; i <= count; i++) {
            let names = await addProducts.nth(i).textContent();
            if (names && productNames.includes(names.trim())) {
                await this.AddToCartButtons.nth(i).click();
                await this.page.waitForTimeout(4000);

            }
        }
    }
}

module.exports = { DashboardPage }