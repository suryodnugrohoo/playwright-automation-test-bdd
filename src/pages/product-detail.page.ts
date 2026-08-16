import { type Page, type Locator, expect } from '@playwright/test';
import { ProductDetailLocators } from '../locators';

/** Actions and state for a single product's detail page. */
export class ProductDetailPage {
  constructor(private readonly page: Page) {}

  name(): Locator {
    return this.page.locator(ProductDetailLocators.name);
  }

  price(): Locator {
    return this.page.locator(ProductDetailLocators.price);
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory-item\.html/);
    await expect(this.name()).toBeVisible();
    await expect(this.price()).toContainText('$');
  }
}
