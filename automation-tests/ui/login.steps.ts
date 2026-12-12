import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { LoginPage } from './pages/LoginPage';
const page = new LoginPage();
Given('the login page is open',()=>{page.visit();});
When('I sign in with demo credentials',()=>{page.login('tomsmith','SuperSecretPassword!');});
When('I sign in with invalid credentials',()=>{page.login('invalid','invalid');});
Then('the secure area is displayed',()=>{cy.location('pathname').should('eq','/secure');});
Then('an invalid username message is displayed',()=>{cy.get('#flash').should('contain.text','Your username is invalid');});