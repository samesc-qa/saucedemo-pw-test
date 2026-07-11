import { test, expect } from "@playwright/test"
import { LoginPage } from "../../pages/LoginPage"
import { InventoryPage } from "../../pages/InventoryPage"
import { Menu } from "../../pages/Menu"

test.describe('Burger menu', () => {

    test.beforeEach(async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin();
        await expect(page).toHaveURL('/inventory.html');
    });

    test('All Items navigates back to the inventory from a detail page', async ({page}) => {
        const inventory = new InventoryPage(page);
        const menu = new Menu(page);

        await inventory.openItem('Sauce Labs Backpack');
        await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+/);

        await menu.open();
        await menu.allItems();

        await expect(page).toHaveURL('/inventory.html');
    });

    test('About links to the Sauce Labs site', async ({page}) => {
        const menu = new Menu(page);

        await menu.open();

        await expect(menu.aboutLink()).toHaveAttribute('href', 'https://saucelabs.com/');
    });

    test('Reset App State clears the cart badge', async ({page}) => {
        const inventory = new InventoryPage(page);
        const menu = new Menu(page);

        await inventory.addItemToCart('Sauce Labs Backpack');
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

        await menu.open();
        await menu.resetAppState();

        await expect(page.locator('.shopping_cart_badge')).toBeHidden();
    });

    test('Logout returns to the login page', async ({page}) => {
        const menu = new Menu(page);

        await menu.open();
        await menu.logout();

        await expect(page).toHaveURL('/');
        await expect(page.getByRole('button', {name: 'Login'})).toBeVisible();
    });

});
