import { test, expect } from "@playwright/test"
import { LoginPage } from "../../pages/LoginPage"
import { ShoppingCart } from "../../pages/ShoppingCart"

test.describe('Valid Login & Add item to cart', () => {

    test.beforeEach(async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin();
        await expect(page).toHaveURL('/inventory.html');
    });

    test('Add Item to Cart - Logout', async ({page}) => {
        const img = page.getByRole('img', {name: "Sauce Labs Backpack"});
        const cart = new ShoppingCart(page);

        await img.click();
        await expect(page).toHaveURL('/inventory-item.html?id=4');

        await page.getByRole('button', {name: 'Add to cart'}).click();
        await expect(page.locator('.shopping_cart_link')).toHaveText('1');

        await cart.ShpCart();
        await expect(page.locator('.cart_item .cart_item_label .inventory_item_name')).toHaveText('Sauce Labs Backpack');

        await page.getByRole('button', {name:'Remove'}).click();
        await expect(page.locator('.cart_item')).toHaveCount(0);
        await expect(page.locator('.shopping_cart_badge')).toBeHidden();

        await page.getByRole('button', {name:'Continue Shopping'}).click();

        await page.getByRole('button', {name:'Open Menu'}).click();
        await page.getByText('Logout').click();

        await expect(page).toHaveURL('/')
    });

});

test.describe('Invalid Login', () => {

    test('Invalid Login Credentials', async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin('wrong_user', 'wrong_password');
        await expect(page.getByText('Username and password do not match any user in this service')).toBeVisible();
    })

});

