import React from 'react'
import {useState} from 'react'
import type { FormSchema, FormErrors } from './type_script/form'
import {formSchema} from './type_script/form'

const Form = () => {

    const [formData, setFormData] = useState<FormSchema>({
        name:'',
        age:0,
        email:'',
        password:'',
        confirmPassword:'',
        phone:'',
        gender:'male'
    })

    const [error, setError] = useState<FormErrors>({})

    const changeInputHandler = (e:React.ChangeEvent<HTMLInputElement | HTMLSelectElement>)=>{//function handles change event coming from
                                                                                             //<input> and <select> tag
        const {name, value} = e.target;
        setFormData({

            ...formData,
            //this is the spread operator. In react when we update object state, React replaces the entire object instead of merging 
            //it automatically.
            //""...formData" copies all existing key-value pairs from formData into a new object.


            [name]:name === "age"?(value ? Number(value) : 0) : value,

            //[name]:... => name:value -> without brackets name would have been taken as the object key, but with brackets [name]
            //we read the value stored inside variable name example) e.target.name can be "name", "email", "age" and so on

            //ternary operator revision -> condition ? expression_if_true : expression_if_false;

            //hence if name==="age" we check -> (value ? Number(value) : 0) so if there is a value convert it to a number, if say the
            //user left a blank space "" and no value-> enter the value as 0

            //if name was not "age", then keep the value as it is
            
            //did this to convert age to a number "20"->20
        })  
        
        setError({
            ...error, [name]:undefined
        })

        //used the spread operator again -> ...error
        //setError will update the error state object
        //spread operator will copy all existing key-value pairs from the current error state into a brand-new object.

        //Why it's needed: If we have errors on multiple fields (e.g., both email and password), we don't want to wipe out the password 
        //error just because the user started typing in the email field.

        //[name]:undefined -> say we had an error in email field -> "email":incorrect email
        //then user starts typing in the email field again, we shall put the error for email field as undefined now ->"email":undefined
    }

    const onSubmitHandler = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const result = formSchema.safeParse(formData)

        if(!result.success){
            setError(result.error.flatten().fieldErrors)
        }else{
            setError({})
            console.log(formData)
        }
    }

    return (
        <form onSubmit={onSubmitHandler} className="w-[40%] mx-auto shadow p-4 rounded">
            <h1 className="text-lg font-bold">User Form</h1>

            <div className='mb-8 flex flex-col'>
                <label htmlFor='name'>Name</label>
                <input 
                type="text" 
                id="name" 
                name="name" 
                className='border border-gray-500 rounded px-2 py-1'
                value={formData.name}
                onChange={changeInputHandler} />
                {error.name && (
                    <span className='text-red-600 text-sm'>{error.name[0]}</span>
                )}
            </div>

            <div className='mb-8 flex flex-col'>
                <label htmlFor='email'>Email</label>
                <input 
                type="email" 
                id="email" 
                name="email" 
                className='border border-gray-500 rounded px-2 py-1'
                value={formData.email}
                onChange={changeInputHandler} />
                {error.email && (
                    <span className='text-red-600 text-sm'>{error.email[0]}</span>
                )}
            </div>

            <div className='mb-8 flex flex-col'>
                <label htmlFor='age'>Age</label>
                <input 
                type="number" 
                id="age" 
                name="age" 
                className='border border-gray-500 rounded px-2 py-1'
                value={formData.age}
                onChange={changeInputHandler} />
                {error.age && (
                    <span className='text-red-600 text-sm'>{error.age[0]}</span>
                )}
            </div>

            <div className='mb-8 flex flex-col'>
                <label htmlFor='password'>Password</label>
                <input 
                type="password" 
                id="password" 
                name="password" 
                className='border border-gray-500 rounded px-2 py-1'
                value={formData.password}
                onChange={changeInputHandler} />
                {error.password && (
                    <span className='text-red-600 text-sm'>{error.password[0]}</span>
                )}
            </div>

            <div className='mb-8 flex flex-col'>
                <label htmlFor='confirmPassword'>Confirm Password</label>
                <input 
                type="password" 
                id="confirmPassword" 
                name="confirmPassword" 
                className='border border-gray-500 rounded px-2 py-1'
                value={formData.confirmPassword}
                onChange={changeInputHandler} />
                {error.confirmPassword && (
                    <span className='text-red-600 text-sm'>{error.confirmPassword[0]}</span>
                )}
            </div>

            <div className='mb-8 flex flex-col'>
                <label htmlFor='phone'>Phone</label>
                <input 
                type="phone" 
                id="phone" 
                name="phone" 
                className='border border-gray-500 rounded px-2 py-1'
                value={formData.phone}
                onChange={changeInputHandler} />
                {error.phone && (
                    <span className='text-red-600 text-sm'>{error.phone[0]}</span>
                )}
            </div>

            <div className="mb-8 flex flex-col">
                <label htmlFor="gender">Gender</label>
                <select className='border border-gray-500 rounded px-2 py-1' value={formData.gender} onChange={changeInputHandler}
                name="gender">
                    <option value='male'>Male</option>
                    <option value='female'>Female</option>
                    <option value='others'>Others</option>
                </select>
                {error.gender && (
                    <span className='text-red-600 text-sm'>{error.gender[0]}</span>
                )}
            </div>

            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded"> Submit</button>

        </form>
    )
}

export default Form