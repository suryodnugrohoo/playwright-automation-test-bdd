import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Then('the inventory shows {int} products', async function (this: CustomWorld, count: number) {
  expect(await this.inventoryPage.count()).toBe(count);
});

Then('every product has a name, a price, and an image', async function (this: CustomWorld) {
  await this.inventoryPage.assertEveryItemHasNamePriceImage();
});

When('the products are sorted by {string}', async function (this: CustomWorld, label: string) {
  await this.inventoryPage.sortByLabel(label);
});

Then('the product names are in ascending order', async function (this: CustomWorld) {
  const names = await this.inventoryPage.productNames();
  expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
});

Then('the product names are in descending order', async function (this: CustomWorld) {
  const names = await this.inventoryPage.productNames();
  expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
});

Then('the product prices are in ascending order', async function (this: CustomWorld) {
  const prices = await this.inventoryPage.productPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

When('the first product is opened', async function (this: CustomWorld) {
  this.openedProductName = await this.inventoryPage.openProductByIndex(0);
});

Then('the product detail page shows that product', async function (this: CustomWorld) {
  await this.productDetailPage.assertLoaded();
  await expect(this.productDetailPage.name()).toHaveText(this.openedProductName);
});
