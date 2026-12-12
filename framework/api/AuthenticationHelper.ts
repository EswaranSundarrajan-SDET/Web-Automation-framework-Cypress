import { ApiClient } from './ApiClient';
export class AuthenticationHelper {
 bearer(token:string){return {Authorization:'Bearer '+token};}
 basic(user:string,password:string){return {Authorization:'Basic '+btoa(user+':'+password)};}
 // Client credentials flow; obtain a fresh token when expired.
 clientCredentials(url:string,id:string,secret:string){
 return cy.request<{access_token:string;expires_in:number}>({method:'POST',url,form:true,body:{grant_type:'client_credentials',client_id:id,client_secret:secret},log:false,retryOnNetworkFailure:false});
 }
}