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

    async removeItemFromCart(itemName: string){
        const item = this.page.locator('.inventory_item').filter({hasText: itemName});
        await item.getByRole('button', {name: 'Remove'}).click();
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

    // --- Sorting (product_sort_container dropdown) ---

    /** Sort by the dropdown's option value: 'az' | 'za' | 'lohi' | 'hilo'. */
    async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'){
        await this.page.locator('[data-test="product-sort-container"]').selectOption(value);
    }

    /** Item prices as numbers (e.g. 29.99), in the order shown. */
    async getItemPrices(){
        const prices = await this.page.locator('.inventory_item_price').allTextContents();
        return prices.map(p => Number(p.replace('$', '')));
    }

    // --- Cart badge ---

    /** The cart badge count as a number, or 0 when the badge is hidden. */
    async getCartBadgeCount(){
        const badge = this.page.locator('.shopping_cart_badge');
        if (await badge.count() === 0) return 0;
        return Number(await badge.textContent());
    }

    // --- Footer social links ---

    footerLink(network: 'Twitter' | 'Facebook' | 'LinkedIn'){
        return this.page.locator(`[data-test="social-${network.toLowerCase()}"]`);
    }

}
