import {Page} from "@playwright/test"

export class ItemDetailPage {

    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async addToCart(){
        await this.page.getByRole('button', {name: 'Add to cart'}).click();
    }

    async removeFromCart(){
        await this.page.getByRole('button', {name: 'Remove'}).click();
    }

    async getName(){
        return this.page.locator('.inventory_details_name').textContent();
    }

    async backToProducts(){
        await this.page.locator('[data-test="back-to-products"]').click();
    }

}
