export class NetworkHelper {
 spy(method:string,url:string,alias:string){return cy.intercept({method,url}).as(alias);}
 mock(method:string,url:string,alias:string,response:{statusCode:number;body?:object;headers?:Record<string,string>}){return cy.intercept({method,url},response).as(alias);}
 wait(alias:string){return cy.wait(`@${alias}` as `@${string}`);}
}