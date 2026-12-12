import Ajv from 'ajv';
export function validateSchema(schema: object, data: unknown): void {
 const validate = new Ajv({allErrors:true}).compile(schema);
 expect(validate(data), JSON.stringify(validate.errors)).to.equal(true);
}