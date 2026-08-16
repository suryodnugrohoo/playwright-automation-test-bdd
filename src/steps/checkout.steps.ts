import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('the user has started checkout with one product', async function (this: CustomWorld) {
  await this.inventoryPage.addFirstItems(1);
  await this.inventoryPage.openCart();
  await this.cartPage.assertLoaded();
  await this.cartPage.checkout();
});

When(
  'the user enters checkout information {string} {string} {string}',
  async function (this: CustomWorld, firstName: string, lastName: string, postalCode: string) {
    await this.checkoutPage.fillInformation(firstName, lastName, postalCode);
    await this.checkoutPage.continue();
  },
);

When('the user finishes the order', async function (this: CustomWorld) {
  await this.checkoutPage.assertOverviewLoaded();
  await this.checkoutPage.finish();
});

Then('the order confirmation {string} is shown', async function (this: CustomWorld, message: string) {
  await this.checkoutPage.assertComplete();
  await expect(this.checkoutPage.completeHeader()).toHaveText(message);
});

Then('a checkout error {string} is shown', async function (this: CustomWorld, message: string) {
  await expect(this.checkoutPage.error()).toHaveText(message);
});

Then('the checkout total equals the item total plus tax', async function (this: CustomWorld) {
  await this.checkoutPage.assertOverviewLoaded();
  const itemTotal = await this.checkoutPage.itemTotal();
  const tax = await this.checkoutPage.tax();
  const total = await this.checkoutPage.total();
  expect(itemTotal).toBeGreaterThan(0);
  expect(tax).toBeGreaterThan(0);
  expect(Number((itemTotal + tax).toFixed(2))).toBe(total);
});
