import { test, expect } from "@playwright/test"
import { LoginPage } from "../../pages/LoginPage"
import { ShoppingCart } from "../../pages/ShoppingCart"
import { InventoryPage } from "../../pages/InventoryPage"
import { ItemDetailPage } from "../../pages/ItemDetailPage"

const INVALID_USERNAME = 'wrong_user';
const INVALID_PASSWORD = 'wrong_password';
const LOCKED_OUT_USERNAME = 'locked_out_user';
const PROBLEM_USERNAME = 'problem_user';
const PERFORMANCE_GLITCH_USERNAME = 'performance_glitch_user';

test.describe('Valid Login', () => {

    test.beforeEach(async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin();
        await expect(page).toHaveURL('/inventory.html');
    });

    test('Add item to cart from the item detail page', async ({page}) => {
        const inventory = new InventoryPage(page);
        const item = new ItemDetailPage(page);
        const cart = new ShoppingCart(page);

        await inventory.openItem('Sauce Labs Backpack');
        await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+/);

        await item.addToCart();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

        await cart.openCart();
        await expect(page).toHaveURL('/cart.html');
        await expect(page.locator('.cart_item .cart_item_label .inventory_item_name')).toHaveText('Sauce Labs Backpack');
    });

    test('Removing the only item from the cart hides the badge', async ({page}) => {
        const inventory = new InventoryPage(page);
        const cart = new ShoppingCart(page);

        await inventory.addItemToCart('Sauce Labs Backpack');
        await cart.openCart();

        await page.getByRole('button', {name: 'Remove'}).click();
        await expect(page.locator('.cart_item')).toHaveCount(0);
        await expect(page.locator('.shopping_cart_badge')).toBeHidden();

        await page.getByRole('button', {name: 'Continue Shopping'}).click();
        await expect(page).toHaveURL('/inventory.html');
    });

    test('Logout returns to the login page', async ({page}) => {
        await page.getByRole('button', {name: 'Open Menu'}).click();
        await page.getByText('Logout').click();
        await expect(page).toHaveURL('/');
    });

});

test.describe('Invalid Login', () => {

    test('Invalid credentials show an error and stay on the login page', async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin(INVALID_USERNAME, INVALID_PASSWORD);

        await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
        await expect(page).toHaveURL('/');
    });

    test('Locked out user shows an error and stays on the login page', async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin(LOCKED_OUT_USERNAME, process.env.TEST_PASSWORD);

        await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
        await expect(page).toHaveURL('/');
    });

    test('Missing username shows the Username required error', async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin('', process.env.TEST_PASSWORD);

        await expect(login.error()).toHaveText('Epic sadface: Username is required');
        await expect(page).toHaveURL('/');
    });

    test('Missing password shows the Password required error', async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin(process.env.TEST_USERNAME, '');

        await expect(login.error()).toHaveText('Epic sadface: Password is required');
        await expect(page).toHaveURL('/');
    });

    test('The error message can be dismissed with the X button', async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin(INVALID_USERNAME, INVALID_PASSWORD);
        await expect(login.error()).toBeVisible();

        await login.dismissError();
        await expect(login.error()).toBeHidden();
    });

});

test.describe('Login - special accounts', () => {

    test('problem_user can log in and reaches the inventory', async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin(PROBLEM_USERNAME, process.env.TEST_PASSWORD);

        await expect(page).toHaveURL('/inventory.html');
    });

    test('performance_glitch_user can log in and reaches the inventory', async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin(PERFORMANCE_GLITCH_USERNAME, process.env.TEST_PASSWORD);

        await expect(page).toHaveURL('/inventory.html');
    });

});

