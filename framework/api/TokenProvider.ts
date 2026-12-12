// Scenario-local OAuth client credentials cache. Never log credentials or tokens.
export class TokenProvider {
 private cached?:{token:string;expiresAt:number};
 constructor(private readonly url:string,private readonly id:string,private readonly secret:string){}
 get(force=false):Cypress.Chainable<string>{
  return cy.then(()=>{if(!force && this.cached && Date.now()<this.cached.expiresAt)return cy.wrap(this.cached.token,{log:false});
  return cy.request<{access_token:string;expires_in:number}>({url:this.url,method:'POST',form:true,body:{grant_type:'client_credentials',client_id:this.id,client_secret:this.secret},log:false,retryOnNetworkFailure:false}).then(r=>{expect(r.status).to.eq(200);const token=r.body.access_token;if(!token)throw new Error('Missing access token');this.cached={token,expiresAt:Date.now()+Math.max(0,r.body.expires_in-30)*1000};return token;});});
 }
 invalidate(){this.cached=undefined;}
}
