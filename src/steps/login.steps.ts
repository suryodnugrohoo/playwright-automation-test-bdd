import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { PASSWORD } from '../data/test-data';

Given('the user is on the login page', async function (this: CustomWorld) {
  await this.loginPage.goto();
});

When('the user logs in as {string}', async function (this: CustomWorld, username: string) {
  await this.loginPage.login(username, PASSWORD);
});

When(
  'the user logs in as {string} with password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    await this.loginPage.login(username, password);
  },
);

When(
  'the user logs in with username {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    await this.loginPage.login(username, password);
  },
);

Then('the inventory page is displayed', async function (this: CustomWorld) {
  await this.inventoryPage.assertLoaded();
});

Then('the inventory page is not displayed', async function (this: CustomWorld) {
  await expect(this.page).not.toHaveURL(/inventory\.html/);
});

Then('an error message {string} is shown', async function (this: CustomWorld, message: string) {
  await expect(this.loginPage.error()).toHaveText(message);
});
