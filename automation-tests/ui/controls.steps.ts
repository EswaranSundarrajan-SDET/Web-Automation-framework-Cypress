import {Given,When,Then} from '@badeball/cypress-cucumber-preprocessor';
import {BrowserHelper} from '../../framework/ui/BrowserHelper';
import {ElementHelper} from '../../framework/ui/ElementHelper';
Given('I open the dropdown demo',()=>{cy.visit('/dropdown');});
When('I select option 2',()=>{new ElementHelper().select('#dropdown','2');});
Then('option 2 is selected',()=>{cy.get('#dropdown').should('have.value','2');});
Given('I open the alerts demo',()=>{cy.visit('/javascript_alerts');});
When('I accept the confirmation',()=>{new BrowserHelper().acceptAlert();cy.contains('button','Click for JS Confirm').click();});
Then('the confirmation result is displayed',()=>{cy.get('#result').should('contain.text','You clicked: Ok');});
