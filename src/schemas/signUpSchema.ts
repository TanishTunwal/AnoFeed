import {email, z} from 'zod'

export const usernameValiation = z.string()//check it is string or not and other errors as well
    .min(2, "User must be of atleast two characters")
    .max(20, "can be of max length 20 only")
    .regex(/^[a-zA-Z0-9_]+$/, "username  must not contain any special character")

export const signUpSchema = z.object({//for multiple field check
    username : usernameValiation,
    email : z.string().email({message : "User email is invalid"}).toLowerCase(),
    password : z.string().min(6,"password length must be atleast 6 letters")
})