import {NextAuthOptions} from "next-auth"
import Credentials from "next-auth/providers/credentials"
import dbConnect from "@/lib/dbConnect"
import UserModel from "@/model/User"
import bcrypt from "bcryptjs" 

//view docs for better context
//ui is created by next auth itself
export const authOptions :NextAuthOptions = {
    providers : [
        //like this there are other Oauth provider like google,github etc.(refer docs) and ui no need just simle work 4 5 line(awesome) 
        //like below code similar way to write 
        Credentials({
            id : "credentials",//look closure these is a difference b/w both
            password : "Credentials",//These two are not that nessary hence can be removed
            Credentials : {//This defines the form fields that NextAuth will expect from the client
                email : {label : "Email",type : "text"},
                password : {label : "password",type : "password"}
            },
            //this is must after the above done
            async authorize(credentials : any) : Promise<any> {
                await dbConnect()

                try {
                    const user = await UserModel.findOne({
                        $or : [
                            {email : credentials.identifier},
                            {username : credentials.identifier}//you can also give ... .password but no need it will handle
                        ]
                    })

                    if(!user) {
                        throw new Error("User not Registered with provided credentials")
                    }

                    if(!user.isVerified) {
                        throw new Error("User is not Verified must be verfied before login")
                    }

                    const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password)//this is important please notice that we have to write it like this only

                    if(!isPasswordCorrect) {
                        throw new Error("User password is invalid, please check again")
                    }

                    return user;

                } catch (error : any) {
                    throw new Error(error)
                }
            }
        })
    ],
    //docs prefer
    pages : {
        signIn : '/sign-in'
    },
    session : {
        strategy: "jwt"//who has token has access
    },
    secret : process.env.NEXTAUTH_SECRET,
    //check /types/next-auth.d.ts
    callbacks : {
        //return jwt and session are must  
        //modification done for jwt and session
        //its like we have store the data in token and session to remove unnessary database query
        async jwt({token,user}) {
            if(user) {
                token._id = user._id?.toString();
                token.isVerified = user.isVerified;
                token.isAcceptingMessage = user.isAcceptingMessage;
                token.username = user.username
            }
            return token;
        },
        async session({token,session}) {
            if(token) {
                session.user._id = token._id;
                session.user.isVerified = token.isVerified;
                session.user.isAcceptingMessage = token.isAcceptingMessage;
                session.user.username = token.username;
            }
            return session
        }
    }
}