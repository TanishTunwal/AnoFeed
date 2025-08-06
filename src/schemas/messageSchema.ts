import {z} from 'zod'

export const MessageSchema = z.object({
    content : z.string().min(10,{message : 'content must be of length 10 atleast'})
    .max(300,{message : "Content length must be less than equal to 300 words"})
})