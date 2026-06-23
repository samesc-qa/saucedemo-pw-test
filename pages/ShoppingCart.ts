import {Page} from "@playwright/test"

export class ShoppingCart {

    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async ShpCart(){
        await this.page.locator('.shopping_cart_link').click();
    }

}