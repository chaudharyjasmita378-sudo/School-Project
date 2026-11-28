import { z } from "zod";

export const PasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\w_-]).{8,25}$/

export const UserLoginSchema =  z.object({
    email: z.email().min(2,"Name must be at least 2 characters long").max(50,"Name must be at most 50 characters long").nonempty("Email is required"),
    password:z.string().regex(PasswordRegex, "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character").nonempty("Password is required"),
    role:z.enum(["principal","teacher","student","parent"], "Role must be one of the following: principal, teacher, student, parent").default("student")
})  
 

export const UserRegisterSchema =  z.object({ 
    name: z.string().min(2, "Name must be at least 2 characters long").max(100, "Name must be at most 100 characters long").nonempty("Name is required"),
    email: z.email().nonempty("Email is required"),
    password: z.string().regex(PasswordRegex, "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character").nonempty("Password is required"),
    role: z.enum(["principal","teacher","student","parent"], "Role must be one of the following: principal, teacher, student, parent").default("student")
})   


export const UserProfileUpdateSchema =  z.object({
    name: z.string().min(2, "Name must be at least 2 characters long").max(100, "Name must be at most 100 characters long").nonempty("Name is required"),
    bio: z.string().min(2,"Bio must be at least 2 character long ").max(500, "Bio must be at most 500 characters long").optional(),
    gender:z.enum(["male","female","other"], "Gender must be one of the following: male, female, other").optional(),
    address: z.string().min(5,"address must be 5 character").max(200, "Address must be at most 200 characters long").optional(),
    role: z.enum(["principal","teacher","student","parent"], "Role must be one of the following: principal, teacher, student, parent").default("student"),
    phone: z.string().min(10,"Phone number must be at least 10 characters long").max(15, "Phone number must be at most 15 characters long").optional(),
}) 


