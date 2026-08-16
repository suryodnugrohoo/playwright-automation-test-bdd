import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';

// Note: `the user adds {int} product(s) to the cart` and `the cart badge shows {int}`
// are reused from cart.steps.ts - a benefit of BDD's shared step library.

When('the user logs out', async function (this: CustomWorld) {
  await this.menuPage.logout();
});

When('the user resets the app state', async function (this: CustomWorld) {
  await this.menuPage.resetAppState();
});

Then('the login page is displayed', async function (this: CustomWorld) {
  await this.loginPage.assertLoaded();
});
