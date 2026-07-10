import {Page} from "@playwright/test"

export class ShoppingCart {

    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async openCart(){
        await this.page.locator('.shopping_cart_link').click();
    }

    async getItemNames(){
        return this.page.locator('.cart_item .inventory_item_name').allTextContents();
    }

    async goToCheckout(){
        await this.page.getByRole('button', {name: 'Checkout'}).click();
    }

}
