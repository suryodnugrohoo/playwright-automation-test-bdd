@cart
Feature: Cart
  As a signed-in shopper
  I want to add and remove products
  So that I can manage what I intend to buy

  Background:
    Given the user is logged in as "standard_user"

  @TC-CART-01 @smoke
  Scenario: Adding one item updates the badge and the cart
    When the user adds 1 product to the cart
    Then the cart badge shows 1
    When the user opens the cart
    Then the cart contains 1 item

  @TC-CART-02
  Scenario: Adding multiple items shows the correct badge count
    When the user adds 3 products to the cart
    Then the cart badge shows 3
    When the user opens the cart
    Then the cart contains 3 items

  @TC-CART-03
  Scenario: Removing an item from the inventory page updates the badge
    When the user adds 1 product to the cart
    Then the cart badge shows 1
    When the user removes the first product from the inventory page
    Then the cart badge shows 0

  @TC-CART-04
  Scenario: Removing an item from the cart page updates the cart
    When the user adds 2 products to the cart
    And the user opens the cart
    Then the cart contains 2 items
    When the user removes the first item from the cart
    Then the cart contains 1 item

  @TC-CART-05
  Scenario: Continue Shopping returns to the inventory page
    When the user opens the cart
    And the user continues shopping
    Then the inventory page is displayed
