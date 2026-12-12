export class BrowserHelper {
 session(id:string,setup:()=>void,validate?:()=>void){return cy.session(id,setup,{validate});}
 clearStorage(){cy.clearAllCookies();cy.clearAllLocalStorage();return cy.clearAllSessionStorage();}
 acceptAlert(){cy.on('window:confirm',()=>true);}
 dismissConfirm(){cy.on('window:confirm',()=>false);}
 frame(selector:string){return cy.get<HTMLIFrameElement>(selector).its('0.contentDocument.body').should('not.be.empty').then(body=>cy.wrap(body));}
 keyboard(selector:string,keys:string){return cy.get(selector).type(keys);}
 hover(selector:string){return cy.get(selector).trigger('mouseover');}
}