import { type Page, type Locator, expect } from '@playwright/test';
import { CartLocators } from '../locators';

/** Actions and state for the cart page. */
export class CartPage {
  constructor(private readonly page: Page) {}

  items(): Locator {
    return this.page.locator(CartLocators.item);
  }

  async count(): Promise<number> {
    return this.items().count();
  }

  async itemNames(): Promise<string[]> {
    const names = await this.page.locator(CartLocators.itemName).allTextContents();
    return names.map((n) => n.trim());
  }

  async removeItemByIndex(index: number): Promise<void> {
    await this.items().nth(index).locator(CartLocators.removeButton).click();
  }

  async continueShopping(): Promise<void> {
    await this.page.locator(CartLocators.continueShopping).click();
  }

  async checkout(): Promise<void> {
    await this.page.locator(CartLocators.checkout).click();
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/cart\.html/);
  }
}
