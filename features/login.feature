@login
Feature: Login
  As a shopper
  I want to sign in to the shop
  So that I can browse and buy products

  Background:
    Given the user is on the login page

  @TC-LOGIN-01 @smoke
  Scenario: Successful login with the standard user
    When the user logs in as "standard_user"
    Then the inventory page is displayed

  @TC-LOGIN-02
  Scenario: Locked-out user is blocked
    When the user logs in as "locked_out_user"
    Then an error message "Epic sadface: Sorry, this user has been locked out." is shown

  @TC-LOGIN-03
  Scenario: Login fails with an invalid password
    When the user logs in as "standard_user" with password "wrong_password"
    Then an error message "Epic sadface: Username and password do not match any user in this service" is shown
    And the inventory page is not displayed

  @TC-LOGIN-04
  Scenario: Username is required
    When the user logs in with username "" and password "secret_sauce"
    Then an error message "Epic sadface: Username is required" is shown

  @TC-LOGIN-05
  Scenario: Password is required
    When the user logs in with username "standard_user" and password ""
    Then an error message "Epic sadface: Password is required" is shown

  @TC-LOGIN-06
  Scenario Outline: Other valid user types can log in
    When the user logs in as "<username>"
    Then the inventory page is displayed

    Examples:
      | username                |
      | problem_user            |
      | performance_glitch_user |
