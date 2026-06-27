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

    async getItemNames(){
        return this.page.locator('.inventory_item_name').allTextContents();
    }

    async getItemCount(){
        return this.page.locator('.inventory_item').count();
    }

    async getCartBadgeCount(){
        const badge = this.page.locator('.shopping_cart_badge');
        return (await badge.isVisible()) ? badge.textContent() : '0';
    }

}
