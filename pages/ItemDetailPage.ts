import {Page} from "@playwright/test"

export class ItemDetailPage {

    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async addToCart(){
        await this.page.getByRole('button', {name: 'Add to cart'}).click();
    }

}
