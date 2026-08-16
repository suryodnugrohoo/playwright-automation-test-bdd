import { type Page, expect } from '@playwright/test';
import { MenuLocators } from '../locators';

/** The slide-out burger menu (logout, reset app state). */
export class MenuPage {
  constructor(private readonly page: Page) {}

  /** Open the menu and wait for it to be usable. */
  async open(): Promise<void> {
    await this.page.locator(MenuLocators.burgerButton).click();
    await expect(this.page.locator(MenuLocators.logoutLink)).toBeVisible();
  }

  async logout(): Promise<void> {
    await this.open();
    await this.page.locator(MenuLocators.logoutLink).click();
  }

  async resetAppState(): Promise<void> {
    await this.open();
    await this.page.locator(MenuLocators.resetLink).click();
  }
}
