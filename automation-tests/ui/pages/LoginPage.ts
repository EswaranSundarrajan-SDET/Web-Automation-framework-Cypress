import { BasePage } from '../../../framework/core/BasePage';
export class LoginPage extends BasePage {
 constructor(){super('/login');}
 login(user:string,password:string){this.elements.type('#username',user);this.elements.type('#password',password,true);return this.elements.click('button[type=submit]');}
}