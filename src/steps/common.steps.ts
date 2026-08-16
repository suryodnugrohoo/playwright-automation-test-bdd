import { Given } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { PASSWORD } from '../data/test-data';

/**
 * Shared steps reused across features. `the user is logged in as ...` is the
 * common precondition (Background) for the inventory, cart, checkout, and
 * session features.
 */
Given('the user is logged in as {string}', async function (this: CustomWorld, username: string) {
  await this.loginPage.goto();
  await this.loginPage.login(username, PASSWORD);
  await this.inventoryPage.assertLoaded();
});
