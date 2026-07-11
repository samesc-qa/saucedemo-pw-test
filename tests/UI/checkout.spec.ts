import { test, expect } from "@playwright/test"
import { LoginPage } from "../../pages/LoginPage"
import { InventoryPage } from "../../pages/InventoryPage"
import { ShoppingCart } from "../../pages/ShoppingCart"
import { CheckoutPage } from "../../pages/CheckoutPage"

test.describe('Checkout - Happy Path', () => {

    test.beforeEach(async ({page}) => {
        const login = new LoginPage(page);

        await page.goto('/');
        await login.sauceDemoLogin();
        await expect(page).toHaveURL('/inventory.html');
    });

    test('Add all inventory items and complete an order', async ({page}) => {
        const inventory = new InventoryPage(page);
        const cart = new ShoppingCart(page);
        const checkout = new CheckoutPage(page);

        const inventoryItemNames = await inventory.getItemNames();
        const inventoryItemCount = await inventory.getItemCount();

        await inventory.addAllItemsToCart();
        await expect(page.locator('.shopping_cart_badge')).toHaveText(String(inventoryItemCount));

        await cart.openCart();
        await expect(page).toHaveURL('/cart.html');

        const cartItemNames = await cart.getItemNames();
        expect(cartItemNames.sort()).toEqual(inventoryItemNames.sort());

        await cart.goToCheckout();
        await expect(page).toHaveURL('/checkout-step-one.html');

        await checkout.fillCustomerInfo();
        await checkout.continueToOverview();
        await expect(page).toHaveURL('/checkout-step-two.html');

        const overviewItemNames = await checkout.getOverviewItemNames();
        expect(overviewItemNames).toHaveLength(inventoryItemCount);

        await expect(page.locator('[data-test="total-label"]')).toHaveText(/Total: \$\d+\.\d{2}/);

        await checkout.finishOrder();
        await expect(page).toHaveURL('/checkout-complete.html');
        await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
        await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();

        await checkout.backToProducts();
        await expect(page).toHaveURL('/inventory.html');
        await expect(page.locator('.shopping_cart_badge')).toBeHidden();
    });

    test('Order summary total equals item total plus tax', async ({page}) => {
        const inventory = new InventoryPage(page);
        const cart = new ShoppingCart(page);
        const checkout = new CheckoutPage(page);

        await inventory.addItemToCart('Sauce Labs Backpack');
        await inventory.addItemToCart('Sauce Labs Bike Light');

        await cart.openCart();
        await cart.goToCheckout();
        await expect(page).toHaveURL('/checkout-step-one.html');

        await checkout.fillCustomerInfo();
        await checkout.continueToOverview();
        await expect(page).toHaveURL('/checkout-step-two.html');

        const itemTotal = await checkout.getItemTotal();
        const tax = await checkout.getTax();
        const total = await checkout.getTotal();

        expect(itemTotal).not.toBeNaN();
        expect(tax).not.toBeNaN();
        expect(total).not.toBeNaN();

        expect(Number((itemTotal + tax).toFixed(2))).toBe(total);
    });

});
