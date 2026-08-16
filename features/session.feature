@session
Feature: Session
  As a signed-in shopper
  I want to log out and reset my session
  So that I can end or clean up my shopping session

  Background:
    Given the user is logged in as "standard_user"

  @TC-SESSION-01 @smoke
  Scenario: Logout returns to the login page
    When the user logs out
    Then the login page is displayed

  @TC-SESSION-02
  Scenario: Reset App State clears the cart
    When the user adds 2 products to the cart
    Then the cart badge shows 2
    When the user resets the app state
    Then the cart badge shows 0
