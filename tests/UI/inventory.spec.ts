import { test, expect } from "@playwright/test"
import { LoginPage } from "../../pages/LoginPage"
import { InventoryPage } from "../../pages/InventoryPage"
import { ItemDetailPage } from "../../pages/ItemDetailPage"

test.describe('Inventory - Products page', () => {

    test.beforeEach(async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin();
        await expect(page).toHaveURL('/inventory.html');
    });

    test('Lists the six catalogue items', async ({page}) => {
        const inventory = new InventoryPage(page);

        await expect(await inventory.getItemCount()).toBe(6);
    });

    test('Sort by name A to Z orders items alphabetically', async ({page}) => {
        const inventory = new InventoryPage(page);

        await inventory.sortBy('az');

        const names = await inventory.getItemNames();
        expect(names).toEqual([...names].sort());
    });

    test('Sort by name Z to A orders items reverse-alphabetically', async ({page}) => {
        const inventory = new InventoryPage(page);

        await inventory.sortBy('za');

        const names = await inventory.getItemNames();
        expect(names).toEqual([...names].sort().reverse());
    });

    test('Sort by price low to high orders items by ascending price', async ({page}) => {
        const inventory = new InventoryPage(page);

        await inventory.sortBy('lohi');

        const prices = await inventory.getItemPrices();
        expect(prices).toEqual([...prices].sort((a, b) => a - b));
    });

    test('Sort by price high to low orders items by descending price', async ({page}) => {
        const inventory = new InventoryPage(page);

        await inventory.sortBy('hilo');

        const prices = await inventory.getItemPrices();
        expect(prices).toEqual([...prices].sort((a, b) => b - a));
    });

    test('Adding an item shows a Remove button and increments the badge', async ({page}) => {
        const inventory = new InventoryPage(page);

        await inventory.addItemToCart('Sauce Labs Backpack');

        const item = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'});
        await expect(item.getByRole('button', {name: 'Remove'})).toBeVisible();
        expect(await inventory.getCartBadgeCount()).toBe(1);
    });

    test('Removing an item from the list restores Add to cart and clears the badge', async ({page}) => {
        const inventory = new InventoryPage(page);

        await inventory.addItemToCart('Sauce Labs Backpack');
        await inventory.removeItemFromCart('Sauce Labs Backpack');

        const item = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'});
        await expect(item.getByRole('button', {name: 'Add to cart'})).toBeVisible();
        expect(await inventory.getCartBadgeCount()).toBe(0);
    });

    test('The badge reflects the number of distinct items added', async ({page}) => {
        const inventory = new InventoryPage(page);

        await inventory.addItemToCart('Sauce Labs Backpack');
        await inventory.addItemToCart('Sauce Labs Bike Light');
        await inventory.addItemToCart('Sauce Labs Bolt T-Shirt');

        expect(await inventory.getCartBadgeCount()).toBe(3);
    });

    test('Opening an item navigates to its detail page', async ({page}) => {
        const inventory = new InventoryPage(page);
        const item = new ItemDetailPage(page);

        await inventory.openItem('Sauce Labs Backpack');

        await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+/);
        expect(await item.getName()).toBe('Sauce Labs Backpack');
    });

    test('Footer exposes the Twitter, Facebook and LinkedIn links', async ({page}) => {
        const inventory = new InventoryPage(page);

        await expect(inventory.footerLink('Twitter')).toBeVisible();
        await expect(inventory.footerLink('Facebook')).toBeVisible();
        await expect(inventory.footerLink('LinkedIn')).toBeVisible();
    });

});

test.describe('Inventory - Item detail page', () => {

    test.beforeEach(async ({page}) => {
        const login = new LoginPage(page);
        const inventory = new InventoryPage(page);

        await page.goto('/');
        await login.sauceDemoLogin();
        await expect(page).toHaveURL('/inventory.html');

        await inventory.openItem('Sauce Labs Backpack');
        await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+/);
    });

    test('Add to cart from the detail page increments the badge', async ({page}) => {
        const item = new ItemDetailPage(page);

        await item.addToCart();

        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
        await expect(page.getByRole('button', {name: 'Remove'})).toBeVisible();
    });

    test('Remove from cart on the detail page clears the badge', async ({page}) => {
        const item = new ItemDetailPage(page);

        await item.addToCart();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

        await item.removeFromCart();

        await expect(page.locator('.shopping_cart_badge')).toBeHidden();
        await expect(page.getByRole('button', {name: 'Add to cart'})).toBeVisible();
    });

    test('Back to products returns to the inventory', async ({page}) => {
        const item = new ItemDetailPage(page);

        await item.backToProducts();

        await expect(page).toHaveURL('/inventory.html');
    });

});
