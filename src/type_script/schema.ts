import z from 'zod'

const stringSchema = z.string()
// stringSchema.parse("hello")
// stringSchema.parse(20)

const numberSchema = z.number();
const booleanSchema = z.boolean();
const nullSchema = z.null();
const undefinedSchema = z.undefined();
const dateSchema = z.date();
const bigintSchema = z.bigint();

// object data type

const objectSchema = z.object({
  name: z.string(),
  age: z.number(),
  isStudent: z.boolean()
});