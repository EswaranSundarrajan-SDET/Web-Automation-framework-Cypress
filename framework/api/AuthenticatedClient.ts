import {ApiClient} from './ApiClient';
import {TokenProvider} from './TokenProvider';
// Only replay safe reads automatically; mutations require explicit idempotency policy.
export class AuthenticatedClient {
 constructor(private readonly api:ApiClient,private readonly tokens:TokenProvider){}
 get<T>(path:string):Cypress.Chainable<Cypress.Response<T>> {
  return this.tokens.get().then(token=>this.api.get<T>(path,{Authorization:'Bearer '+token})).then(response=>{
   if(response.status!==401)return cy.wrap(response,{log:false});
   this.tokens.invalidate();
   return this.tokens.get(true).then(token=>this.api.get<T>(path,{Authorization:'Bearer '+token}));
  });
 }
}
