import { test, expect } from "@playwright/test"
import { LoginPage } from "../../pages/LoginPage"
import { ShoppingCart } from "../../pages/ShoppingCart"
import { CheckoutPage } from "../../pages/CheckoutPage"

test.describe('Checkout - Negative Paths', () => {

    test.beforeEach(async ({page}) => {
        const login = new LoginPage(page);
        const cart = new ShoppingCart(page);

        await page.goto('/');
        await login.sauceDemoLogin();
        await expect(page).toHaveURL('/inventory.html');

        await page.locator('.inventory_item .btn_inventory').first().click();
        await cart.ShpCart();
        await cart.goToCheckout();
        await expect(page).toHaveURL('/checkout-step-one.html');
    });

    test('Submitting an empty form shows the First Name error', async ({page}) => {
        const checkout = new CheckoutPage(page);

        await checkout.continueToOverview();

        await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');
        await expect(page).toHaveURL('/checkout-step-one.html');
    });

    test('Missing last name shows the Last Name error', async ({page}) => {
        const checkout = new CheckoutPage(page);

        await checkout.fillCustomerInfo(undefined, '', undefined);
        await checkout.continueToOverview();

        await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required');
        await expect(page).toHaveURL('/checkout-step-one.html');
    });

    test('Missing postal code shows the Postal Code error', async ({page}) => {
        const checkout = new CheckoutPage(page);

        await checkout.fillCustomerInfo(undefined, undefined, '');
        await checkout.continueToOverview();

        await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');
        await expect(page).toHaveURL('/checkout-step-one.html');
    });

    test('Cancelling step one returns to the cart page', async ({page}) => {
        const checkout = new CheckoutPage(page);

        await checkout.cancel();

        await expect(page).toHaveURL('/cart.html');
    });

});
