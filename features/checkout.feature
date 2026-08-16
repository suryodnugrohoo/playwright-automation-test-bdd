@checkout
Feature: Checkout
  As a signed-in shopper
  I want to check out the products in my cart
  So that I can complete a purchase

  Background:
    Given the user is logged in as "standard_user"
    And the user has started checkout with one product

  @TC-CHECKOUT-01 @smoke
  Scenario: Complete an order
    When the user enters checkout information "Suryo" "Nugroho" "12345"
    And the user finishes the order
    Then the order confirmation "Thank you for your order!" is shown

  @TC-CHECKOUT-02
  Scenario: First name is required
    When the user enters checkout information "" "Nugroho" "12345"
    Then a checkout error "Error: First Name is required" is shown

  @TC-CHECKOUT-03
  Scenario: Last name is required
    When the user enters checkout information "Suryo" "" "12345"
    Then a checkout error "Error: Last Name is required" is shown

  @TC-CHECKOUT-04
  Scenario: Postal code is required
    When the user enters checkout information "Suryo" "Nugroho" ""
    Then a checkout error "Error: Postal Code is required" is shown

  @TC-CHECKOUT-05
  Scenario: Overview shows the correct totals
    When the user enters checkout information "Suryo" "Nugroho" "12345"
    Then the checkout total equals the item total plus tax
