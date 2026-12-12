@smoke @regression
Feature: Booking API
 Scenario: Retrieve bookings
  When I request the booking list
  Then the booking list response is successful
