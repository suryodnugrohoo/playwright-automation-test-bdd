import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('the user adds {int} product(s) to the cart', async function (this: CustomWorld, count: number) {
  await this.inventoryPage.addFirstItems(count);
});

Then('the cart badge shows {int}', async function (this: CustomWorld, count: number) {
  expect(await this.inventoryPage.cartBadgeCount()).toBe(count);
});

When('the user opens the cart', async function (this: CustomWorld) {
  await this.inventoryPage.openCart();
  await this.cartPage.assertLoaded();
});

Then('the cart contains {int} item(s)', async function (this: CustomWorld, count: number) {
  expect(await this.cartPage.count()).toBe(count);
});

When('the user removes the first product from the inventory page', async function (this: CustomWorld) {
  await this.inventoryPage.removeItemByIndex(0);
});

When('the user removes the first item from the cart', async function (this: CustomWorld) {
  await this.cartPage.removeItemByIndex(0);
});

When('the user continues shopping', async function (this: CustomWorld) {
  await this.cartPage.continueShopping();
});
