@regression
Feature: Framework validation
 Scenario: Approved fallback locator resolves a unique element
  Given I open the dropdown demo
  Then the approved fallback resolves the dropdown
 Scenario: Network mock returns the configured response
  Given I open the dropdown demo
  Then a mocked network request returns the configured response
