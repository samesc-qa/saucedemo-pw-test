import { test, expect } from "@playwright/test"
import { LoginPage } from "../../pages/LoginPage"
import { InventoryPage } from "../../pages/InventoryPage"
import { ShoppingCart } from "../../pages/ShoppingCart"

test.describe('Shopping cart', () => {

    test.beforeEach(async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin();
        await expect(page).toHaveURL('/inventory.html');
    });

    test('Added items appear in the cart', async ({page}) => {
        const inventory = new InventoryPage(page);
        const cart = new ShoppingCart(page);

        await inventory.addItemToCart('Sauce Labs Backpack');
        await inventory.addItemToCart('Sauce Labs Bike Light');
        await cart.openCart();
        await expect(page).toHaveURL('/cart.html');

        expect((await cart.getItemNames()).sort()).toEqual(
            ['Sauce Labs Backpack', 'Sauce Labs Bike Light'].sort()
        );
    });

    test('Continue shopping returns to the inventory', async ({page}) => {
        const inventory = new InventoryPage(page);
        const cart = new ShoppingCart(page);

        await inventory.addItemToCart('Sauce Labs Backpack');
        await cart.openCart();
        await cart.continueShopping();

        await expect(page).toHaveURL('/inventory.html');
    });

    test('Removing one of several items leaves the rest in the cart', async ({page}) => {
        const inventory = new InventoryPage(page);
        const cart = new ShoppingCart(page);

        await inventory.addItemToCart('Sauce Labs Backpack');
        await inventory.addItemToCart('Sauce Labs Bike Light');
        await cart.openCart();

        await cart.removeItem('Sauce Labs Backpack');

        expect(await cart.getItemCount()).toBe(1);
        expect(await cart.getItemNames()).toEqual(['Sauce Labs Bike Light']);
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    });

    test('Removing the last item empties the cart and hides the badge', async ({page}) => {
        const inventory = new InventoryPage(page);
        const cart = new ShoppingCart(page);

        await inventory.addItemToCart('Sauce Labs Backpack');
        await cart.openCart();

        await cart.removeItem('Sauce Labs Backpack');

        expect(await cart.getItemCount()).toBe(0);
        await expect(page.locator('.shopping_cart_badge')).toBeHidden();
    });

});
