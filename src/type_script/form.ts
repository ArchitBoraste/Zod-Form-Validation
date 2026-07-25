import z from 'zod'

export const formSchema = z
    .object({
        name:z.string().min(1, "name is required"),
        //z.string ensures that whatever passed should be a sting, if user passes number->123 or boolean->true then zod rejects it
        //min(1, "error message")-> should be min 1 character and if not then error message

        email:z.email("Invalid Email"),
        //checks email condn and if not email throws error message

        age:z.number().int("Age must be a number").min(18, "Age must be above 18"),

        password:z.string()
        .min(8, "Password must be atleast 8 characters")
        .regex(/[A-Z]/, "Password must containe atleast one uppercase letter")
        .regex(/[0-9]/, "Password must contain atleast one number"),

        confirmPassword:z.string().min(1, "Confirm password is required"),

        phone: z.string().min(10, "Min 10 digits in the phone num"),

        gender: z.enum(['male', 'female', 'other'], {
                    message: "Please select a valid gender"
                })
        
    })
    .refine((data) => data.password === data.confirmPassword,{
        message:"Passwords do not not match",
        path : ["confirmPassword"] //attatch the error message to confirm password
    })


export type FormSchema = z.infer<typeof formSchema>
//typeof formSchema: Gets the TypeScript type of your Zod schema variable.
//z.infer<...>: A Zod utility that converts a Zod schema into a standard TypeScript type.

//if form schema looks like->
//const formSchema = z.object({
//   name: z.string(),
//   age: z.number(),
//   email: z.string().email(),
//});

//it will be coverted to->
// type Form = {
//   name: string;
//   age: number;
//   email: string;
// };


export type FormErrors = Partial<Record<keyof FormSchema, string[]>>

// keyof Form
// Extracts all property names from the Form type as a union of strings.
// Result: "name" | "age" | "email"

// Record<keyof Form, string[]>
// Record<Keys, ValueType> builds an object type where each key gets mapped to a specific type.
// Here, it maps every field key to an array of error strings (string[]), because a single form field can have multiple error messages.
// Result:
// {
//   name: string[];
//   age: string[];
//   email: string[];
// }

// Partial<...>
// Makes every field in that object optional (?).
// This is necessary because when a form is loaded or completely valid, fields won't have any error messages.