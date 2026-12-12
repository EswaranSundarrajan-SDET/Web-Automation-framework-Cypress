@smoke @regression
Feature: Login
 Scenario: Valid credentials
  Given the login page is open
  When I sign in with demo credentials
  Then the secure area is displayed
 Scenario: Invalid credentials
  Given the login page is open
  When I sign in with invalid credentials
  Then an invalid username message is displayed
