import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { BookingClient } from './clients/BookingClient';
When('I request the booking list',()=>{new BookingClient().list().as('response');});
Then('the booking list response is successful',()=>{cy.get<Cypress.Response<unknown>>('@response').then(response=>{expect(response.status).to.eq(200);expect(response.body).to.be.an('array');});});