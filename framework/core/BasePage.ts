import { ElementHelper } from '../ui/ElementHelper';
export abstract class BasePage {
 protected readonly elements = new ElementHelper();
 constructor(private readonly path:string) {}
 visit() {return cy.visit(this.path);}
}