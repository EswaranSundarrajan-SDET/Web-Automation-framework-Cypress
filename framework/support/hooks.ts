import { Before, After } from '@badeball/cypress-cucumber-preprocessor';
// Common hooks for UI and API scenarios.
Before(() => { cy.log('Scenario started'); });
After(() => { cy.log('Scenario finished'); });