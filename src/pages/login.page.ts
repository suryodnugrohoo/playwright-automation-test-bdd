import { type Page, type Locator, expect } from '@playwright/test';
import { LoginLocators } from '../locators';

/** Actions and state for the SauceDemo login page. */
export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.fill(LoginLocators.username, username);
    await this.page.fill(LoginLocators.password, password);
    await this.page.click(LoginLocators.loginButton);
  }

  error(): Locator {
    return this.page.locator(LoginLocators.errorMessage);
  }

  /** Assert the login page is shown (used after logout). */
  async assertLoaded(): Promise<void> {
    await expect(this.page.locator(LoginLocators.loginButton)).toBeVisible();
    await expect(this.page.locator(LoginLocators.username)).toBeVisible();
  }
}
