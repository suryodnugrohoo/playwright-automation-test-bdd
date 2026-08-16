@inventory
Feature: Inventory
  As a signed-in shopper
  I want to browse and sort the products
  So that I can find what I want to buy

  Background:
    Given the user is logged in as "standard_user"

  @TC-INV-01 @smoke
  Scenario: All products are listed
    Then the inventory shows 6 products

  @TC-INV-02
  Scenario: Each product shows a name, price, and image
    Then every product has a name, a price, and an image

  @TC-INV-03
  Scenario: Sort products by name A to Z
    When the products are sorted by "Name (A to Z)"
    Then the product names are in ascending order

  @TC-INV-04
  Scenario: Sort products by name Z to A
    When the products are sorted by "Name (Z to A)"
    Then the product names are in descending order

  @TC-INV-05
  Scenario: Sort products by price low to high
    When the products are sorted by "Price (low to high)"
    Then the product prices are in ascending order

  @TC-INV-06
  Scenario: Open a product detail page
    When the first product is opened
    Then the product detail page shows that product
