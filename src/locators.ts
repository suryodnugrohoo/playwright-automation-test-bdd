/**
 * Central catalogue of every selector, grouped by page. No actions, no
 * assertions. SauceDemo exposes stable `data-test` attributes, preferred over
 * CSS classes.
 */

export const LoginLocators = {
  username: '[data-test="username"]',
  password: '[data-test="password"]',
  loginButton: '[data-test="login-button"]',
  errorMessage: '[data-test="error"]',
} as const;

export const InventoryLocators = {
  container: '.inventory_list',
  title: '.title',
  item: '.inventory_item',
  itemName: '.inventory_item_name',
  itemPrice: '.inventory_item_price',
  itemImage: '.inventory_item_img img',
  itemButton: 'button.btn_inventory',
  sortDropdown: '[data-test="product-sort-container"]',
} as const;

export const HeaderLocators = {
  cartLink: '[data-test="shopping-cart-link"]',
  cartBadge: '[data-test="shopping-cart-badge"]',
} as const;

export const MenuLocators = {
  burgerButton: '#react-burger-menu-btn',
  allItemsLink: '#inventory_sidebar_link',
  logoutLink: '#logout_sidebar_link',
  resetLink: '#reset_sidebar_link',
} as const;

export const CartLocators = {
  item: '.cart_item',
  itemName: '.inventory_item_name',
  removeButton: 'button.cart_button',
  continueShopping: '[data-test="continue-shopping"]',
  checkout: '[data-test="checkout"]',
} as const;

export const CheckoutLocators = {
  firstName: '[data-test="firstName"]',
  lastName: '[data-test="lastName"]',
  postalCode: '[data-test="postalCode"]',
  continueButton: '[data-test="continue"]',
  cancelButton: '[data-test="cancel"]',
  finishButton: '[data-test="finish"]',
  error: '[data-test="error"]',
  itemTotalLabel: '[data-test="subtotal-label"]',
  taxLabel: '[data-test="tax-label"]',
  totalLabel: '[data-test="total-label"]',
  completeHeader: '[data-test="complete-header"]',
} as const;

export const ProductDetailLocators = {
  name: '.inventory_details_name',
  price: '.inventory_details_price',
  backButton: '[data-test="back-to-products"]',
} as const;
