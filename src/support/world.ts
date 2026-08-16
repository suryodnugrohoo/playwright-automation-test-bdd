import { World, type IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { type BrowserContext, type Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { ProductDetailPage } from '../pages/product-detail.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { MenuPage } from '../pages/menu.page';

/**
 * Custom Cucumber World. One instance per scenario, holding the browser
 * context, the page, and the page objects the steps talk to.
 */
export class CustomWorld extends World {
  context!: BrowserContext;
  page!: Page;

  loginPage!: LoginPage;
  inventoryPage!: InventoryPage;
  productDetailPage!: ProductDetailPage;
  cartPage!: CartPage;
  checkoutPage!: CheckoutPage;
  menuPage!: MenuPage;

  /** Scratch space for values passed between steps within a scenario. */
  openedProductName = '';

  constructor(options: IWorldOptions) {
    super(options);
  }

  /** Instantiate the page objects once the page exists (called from hooks). */
  initPages(): void {
    this.loginPage = new LoginPage(this.page);
    this.inventoryPage = new InventoryPage(this.page);
    this.productDetailPage = new ProductDetailPage(this.page);
    this.cartPage = new CartPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
    this.menuPage = new MenuPage(this.page);
  }
}

setWorldConstructor(CustomWorld);
