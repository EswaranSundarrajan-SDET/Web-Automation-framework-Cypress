// Log only caller-supplied non-sensitive diagnostic messages.
export class Logger {
 static info(message:string){return cy.log(message);}
 static failure(error:Error){Cypress.log({name:'failure',message:error.name});throw error;}
}