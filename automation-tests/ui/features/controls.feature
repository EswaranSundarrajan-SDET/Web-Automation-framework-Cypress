@regression
Feature: Browser controls
 Scenario: Select a dropdown option
  Given I open the dropdown demo
  When I select option 2
  Then option 2 is selected
 Scenario: Accept a confirmation
  Given I open the alerts demo
  When I accept the confirmation
  Then the confirmation result is displayed
