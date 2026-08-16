import { type Page, type Locator, expect } from '@playwright/test';
import { CheckoutLocators } from '../locators';

/** Actions and state across the checkout flow (information, overview, complete). */
export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.page.fill(CheckoutLocators.firstName, firstName);
    await this.page.fill(CheckoutLocators.lastName, lastName);
    await this.page.fill(CheckoutLocators.postalCode, postalCode);
  }

  async continue(): Promise<void> {
    await this.page.locator(CheckoutLocators.continueButton).click();
  }

  async finish(): Promise<void> {
    await this.page.locator(CheckoutLocators.finishButton).click();
  }

  error(): Locator {
    return this.page.locator(CheckoutLocators.error);
  }

  completeHeader(): Locator {
    return this.page.locator(CheckoutLocators.completeHeader);
  }

  async assertOverviewLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
  }

  async assertComplete(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
    await expect(this.completeHeader()).toBeVisible();
  }

  /** Parse a dollar amount out of one of the summary labels. */
  private async money(selector: string): Promise<number> {
    const text = (await this.page.locator(selector).textContent()) ?? '';
    const match = text.match(/\$([0-9]+(?:\.[0-9]+)?)/);
    return match ? parseFloat(match[1]) : NaN;
  }

  itemTotal(): Promise<number> {
    return this.money(CheckoutLocators.itemTotalLabel);
  }

  tax(): Promise<number> {
    return this.money(CheckoutLocators.taxLabel);
  }

  total(): Promise<number> {
    return this.money(CheckoutLocators.totalLabel);
  }
}
