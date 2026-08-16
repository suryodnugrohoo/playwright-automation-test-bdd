import { type Page, type Locator, expect } from '@playwright/test';
import { InventoryLocators, HeaderLocators } from '../locators';

/** Actions and state for the SauceDemo inventory (products) page. */
export class InventoryPage {
  constructor(private readonly page: Page) {}

  title(): Locator {
    return this.page.locator(InventoryLocators.title);
  }

  items(): Locator {
    return this.page.locator(InventoryLocators.item);
  }

  /** Assert the inventory page has loaded after a successful login. */
  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.title()).toHaveText('Products');
    await expect(this.page.locator(InventoryLocators.container)).toBeVisible();
  }

  async count(): Promise<number> {
    return this.items().count();
  }

  async productNames(): Promise<string[]> {
    const names = await this.page.locator(InventoryLocators.itemName).allTextContents();
    return names.map((n) => n.trim());
  }

  async productPrices(): Promise<number[]> {
    const prices = await this.page.locator(InventoryLocators.itemPrice).allTextContents();
    return prices.map((p) => parseFloat(p.replace('$', '').trim()));
  }

  /** Assert every product exposes a name, a price, and a visible image. */
  async assertEveryItemHasNamePriceImage(): Promise<void> {
    const total = await this.count();
    for (let i = 0; i < total; i++) {
      const item = this.items().nth(i);
      await expect(item.locator(InventoryLocators.itemName)).not.toBeEmpty();
      await expect(item.locator(InventoryLocators.itemPrice)).toContainText('$');
      await expect(item.locator(InventoryLocators.itemImage)).toBeVisible();
    }
  }

  /** Sort by the dropdown's visible label, e.g. "Name (A to Z)". */
  async sortByLabel(label: string): Promise<void> {
    await this.page.selectOption(InventoryLocators.sortDropdown, { label });
  }

  /** Open a product's detail page by index. Returns the clicked name. */
  async openProductByIndex(index: number): Promise<string> {
    const nameLocator = this.page.locator(InventoryLocators.itemName).nth(index);
    const name = (await nameLocator.textContent())?.trim() ?? '';
    await nameLocator.click();
    return name;
  }

  /** Add the first `count` products to the cart. */
  async addFirstItems(count: number): Promise<void> {
    for (let i = 0; i < count; i++) {
      await this.items().nth(i).locator(InventoryLocators.itemButton).click();
    }
  }

  /** Toggle the nth product's button again to remove it from the inventory page. */
  async removeItemByIndex(index: number): Promise<void> {
    await this.items().nth(index).locator(InventoryLocators.itemButton).click();
  }

  /** Current cart badge count (0 when the badge is not shown). */
  async cartBadgeCount(): Promise<number> {
    const badge = this.page.locator(HeaderLocators.cartBadge);
    if ((await badge.count()) === 0) return 0;
    return parseInt(((await badge.textContent()) ?? '0').trim(), 10) || 0;
  }

  /** Navigate to the cart page via the header cart icon. */
  async openCart(): Promise<void> {
    await this.page.locator(HeaderLocators.cartLink).click();
  }
}
