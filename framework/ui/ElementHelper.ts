// Cypress queries and assertions retry automatically; avoid fixed sleeps.
export class ElementHelper {
  get(selector:string) {return cy.get(selector);}
  click(selector:string) {return this.get(selector).should('be.visible').click();}
  type(selector:string,value:string,secret=false) {return this.get(selector).should('be.visible').clear().type(value,{log:!secret});}
  select(selector:string,value:string) {return this.get(selector).select(value);}
  check(selector:string) {return this.get(selector).check();}
  text(selector:string,value:string) {return this.get(selector).should('contain.text',value);}
  shadow(host:string,selector:string) {return cy.get(host).shadow().find(selector);}
  upload(selector:string,path:string) {return this.get(selector).selectFile(path);}
  // Explicit approved alternatives; fail if the match is ambiguous.
  fallback(selectors:string[]) {return cy.get(selectors.join(',')).should('have.length',1);}
}