import { sendVerificationEmail } from "@/helpers/sendVerifcationEmail";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import bcrypt from 'bcryptjs'

export async function POST(request : Request) {
    await dbConnect() 

    try{
        //get the required params
        const {username,email,password} = await request.json()

        //validate required fields
        if(!username || !email || !password) {
            return Response.json({
                success : false,
                message : "Username, email, and password are required"
            },{status : 400})
        }

        //validate email format
        const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
        if(!emailRegex.test(email)) {
            return Response.json({
                success : false,
                message : "Please provide a valid email address"
            },{status : 400})
        }

        //validate password length
        if(password.length < 6) {
            return Response.json({
                success : false,
                message : "Password must be at least 6 characters long"
            },{status : 400})
        }

        //checking for username if already exists or not
        const existingUserVerifiedByUsername = await UserModel.findOne({
            username : username,
            isVerified : true
        })
        //handling if already exists
        if(existingUserVerifiedByUsername) {
            return Response.json(
                {
                    success : false,
                    message : "Username already exist"
                },
                {
                    status : 400
                }
            )
        }

        //check by email and create a otp for verification
        const existingUserByEmail = await UserModel.findOne({email})
        const verifyCode = Math.floor(100000 + Math.random() * 900000).toString()

        //if user already exists by email
        if(existingUserByEmail) {
            //checking is that person verified
            if(existingUserByEmail.isVerified) {
                //already exists
                return Response.json(
                {
                    success : false,
                    message : "User already exist by this Email"
                },
                {
                    status : 400
                }
            )
            } else {
                //no verified store the new password and time expiry
                const hashPassword = await bcrypt.hash(password,10)
                existingUserByEmail.password = hashPassword;
                existingUserByEmail.verifyCode = verifyCode;
                existingUserByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000)
                await existingUserByEmail.save()
            }
        } else {
            //create the new User with expirydate
            const encryptedPassword = await bcrypt.hash(password,10)
            const expiryDate = new Date()
            expiryDate.setHours(expiryDate.getHours()+1)

            const newUser = new UserModel({
                username,
                email,
                password : encryptedPassword,
                isVerified : false,
                verifyCodeExpiry : expiryDate,
                verifyCode,
                isAcceptingMessage : true,
                message : []
            })

            await newUser.save()
        }

        //otp send to mail
        const emailResponse = await sendVerificationEmail(
            email,
            username,
            verifyCode
        )

        //by change fail occur to handle that
        if(!emailResponse) {
            return Response.json({
                success : false,
                message : "Error while email Verification"
            },{status : 500})
        }

        //final response if all goes well
        return Response.json({
                success : true,
                message : "User Registered Successfully.Please Verify your email"
            },{status : 201})

    } catch(error: any) {
        console.log("Error while registering user ",error);
        
        // Handle MongoDB duplicate key error (E11000)
        if (error.code === 11000) {
            const duplicateField = Object.keys(error.keyValue)[0];
            const duplicateValue = error.keyValue[duplicateField];
            
            return Response.json(
                {
                    success: false,
                    message: `${duplicateField === 'username' ? 'Username' : 'Email'} '${duplicateValue}' is already taken. Please choose a different one.`
                },
                {
                    status: 409 // 409 Conflict for duplicate resource
                }
            )
        }
        
        return Response.json(
            {
                success : false,
                message : "Error registering user"
            },
            {
                status : 500 
            }
        )
    }
}