import {z} from 'zod'

export const verifyCodeSchema = z.object({
    code: z.string()
        .length(6, 'Verification code must be exactly 6 characters')
        .regex(/^\d{6}$/, 'Verification code must contain only numbers')
})

export const verifySchema = z.object({
    code: z.string()
        .length(6, 'Verification code must be exactly 6 characters')
        .regex(/^\d{6}$/, 'Verification code must contain only numbers'),
    username: z.string()
        .min(2, 'Username must be at least 2 characters')
        .max(20, 'Username must be at most 20 characters')
        .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores')
})
