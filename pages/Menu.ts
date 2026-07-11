import {Page} from "@playwright/test"

/**
 * The burger (hamburger) menu shared across the inventory, cart and detail
 * pages. One page object for the shared navigation component.
 */
export class Menu {

    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async open(){
        await this.page.getByRole('button', {name: 'Open Menu'}).click();
    }

    async close(){
        await this.page.getByRole('button', {name: 'Close Menu'}).click();
    }

    async allItems(){
        await this.page.locator('[data-test="inventory-sidebar-link"]').click();
    }

    async logout(){
        await this.page.locator('[data-test="logout-sidebar-link"]').click();
    }

    async resetAppState(){
        await this.page.locator('[data-test="reset-sidebar-link"]').click();
    }

    aboutLink(){
        return this.page.locator('[data-test="about-sidebar-link"]');
    }

}
