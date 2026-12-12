import {Then} from '@badeball/cypress-cucumber-preprocessor';
import {ElementHelper} from '../../framework/ui/ElementHelper';
import {NetworkHelper} from '../../framework/ui/NetworkHelper';
Then('the approved fallback resolves the dropdown',()=>{new ElementHelper().fallback(['#missing-primary','#dropdown']).should('have.id','dropdown');});
Then('a mocked network request returns the configured response',()=>{const network=new NetworkHelper();network.mock('GET','**/framework-probe','probe',{statusCode:200,body:{ok:true}});cy.window().then(win=>{void win.fetch('/framework-probe');});network.wait('probe').its('response.body.ok').should('eq',true);});
