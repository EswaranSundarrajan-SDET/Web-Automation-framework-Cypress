@regression
Feature: Booking mutations
 Scenario: Create and update an isolated booking
  When I create a unique booking
  Then the booking can be replaced and partially updated
 Scenario: Reject unauthenticated updates
  When I create a unique booking
  Then an unauthenticated update is rejected
