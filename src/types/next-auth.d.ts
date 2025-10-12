import 'next-auth'
import { DefaultSession } from 'next-auth'

// We use module augmentation to extend NextAuth's built-in User interface
// so that TypeScript is aware of our custom properties (_id, isVerified, etc.)
declare module 'next-auth' {
    
    interface User {
        _id? : string,
        isVerified? : boolean,
        isAcceptingMessage? : boolean,
        username? : string
    }
    interface Session {
        user : {
            _id? : string,
            isVerified? : boolean,
            isAcceptingMessage? : boolean,
            username? : string
        } & DefaultSession['user']//this means this key will be there either data is there or not
    }
}

declare module 'next-auth/jwt' {
    interface JWT {
        _id? : string,
        isVerified? : boolean,
        isAcceptingMessage? : boolean,
        username? : string
    }
} 