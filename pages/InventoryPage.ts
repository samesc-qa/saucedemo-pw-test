import {Page} from "@playwright/test"

export class InventoryPage {

    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async addAllItemsToCart(){
        const addToCartButtons = this.page.locator('.inventory_item .btn_inventory');
        const count = await addToCartButtons.count();
        for (let i = 0; i < count; i++) {
            await addToCartButtons.nth(i).click();
        }
    }

    async addItemToCart(itemName: string){
        const item = this.page.locator('.inventory_item').filter({hasText: itemName});
        await item.getByRole('button', {name: 'Add to cart'}).click();
    }

    async openItem(itemName: string){
        await this.page.getByRole('img', {name: itemName}).click();
    }

    async getItemNames(){
        return this.page.locator('.inventory_item_name').allTextContents();
    }

    async getItemCount(){
        return this.page.locator('.inventory_item').count();
    }

}
