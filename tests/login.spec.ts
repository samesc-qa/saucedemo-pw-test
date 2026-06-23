import { test, expect } from "@playwright/test"
import { LoginPage } from "../pages/LoginPage"
import { ShoppingCart } from "../pages/ShoppingCart"

test.describe('Inventory', () => {

    test.beforeEach(async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('https://www.saucedemo.com/');

        await login.sauceDemoLogin();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

    test('Add Item to Cart', async ({page}) => {
        const img = page.getByRole('img', {name: "Sauce Labs Backpack"});
        const cart = new ShoppingCart(page);

        await img.click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');

        await page.getByRole('button', {name: 'Add to cart'}).click();
        await expect(page.locator('.shopping_cart_link')).toHaveText('1');

        await cart.ShpCart();
        await expect(page.locator('.cart_item .cart_item_label .inventory_item_name')).toHaveText('Sauce Labs Backpack');

    });

});