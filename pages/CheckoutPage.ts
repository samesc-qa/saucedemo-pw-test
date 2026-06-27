import {Page} from "@playwright/test"

export class CheckoutPage {

    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    // --- Step One: customer information form ---

    async fillCustomerInfo(
        firstName = process.env.CHECKOUT_FIRST_NAME!,
        lastName = process.env.CHECKOUT_LAST_NAME!,
        postalCode = process.env.CHECKOUT_ZIP!
    ){
        await this.page.locator('[data-test="firstName"]').fill(firstName);
        await this.page.locator('[data-test="lastName"]').fill(lastName);
        await this.page.locator('[data-test="postalCode"]').fill(postalCode);
    }

    async continueToOverview(){
        await this.page.locator('[data-test="continue"]').click();
    }

    async cancel(){
        await this.page.locator('[data-test="cancel"]').click();
    }

    async getErrorMessage(){
        return this.page.locator('[data-test="error"]').textContent();
    }

    // --- Step Two: order overview ---

    async getOverviewItemNames(){
        return this.page.locator('.cart_item .inventory_item_name').allTextContents();
    }

    async getSummaryTotal(){
        return this.page.locator('[data-test="total-label"]').textContent();
    }

    async finishOrder(){
        await this.page.locator('[data-test="finish"]').click();
    }

    // --- Complete page ---

    async getCompleteHeader(){
        return this.page.locator('[data-test="complete-header"]').textContent();
    }

    async backToProducts(){
        await this.page.locator('[data-test="back-to-products"]').click();
    }

}
