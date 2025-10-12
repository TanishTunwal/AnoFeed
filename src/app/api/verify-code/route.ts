import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import {verifySchema } from "@/schemas/verifySchema";

// GET → query params only.

// POST/PUT → body only.

export async function POST(request : Request) {
    await dbConnect()
    
    try {
        const body = await request.json()
        
        // Validate input with Zod
        const result = verifySchema.safeParse(body)
        if (!result.success) {
            return Response.json({
                success: false,
                message: "Invalid input data",
                errors: result.error.format()
            }, {
                status: 400
            })
        }

        const { code, username } = result.data

        const decodedUser = decodeURIComponent(username)//Converts URL-encoded form → normal string

        const user = await UserModel.findOne({
            username: decodedUser
        })

        if (!user) {
            return Response.json({
                success: false,
                message: "User not found"
            }, {
                status: 404
            })
        }

        // Check if user is already verified
        if (user.isVerified) {
            return Response.json({
                success: false,
                message: "User is already verified"
            }, {
                status: 400
            })
        }

        const isCodeValid = user.verifyCode === code
        const isCodeNotExpired = new Date(user.verifyCodeExpiry) > new Date()

        // Check code validity first
        if (!isCodeValid) {
            return Response.json({
                success: false,
                message: "Invalid verification code"
            }, {
                status: 400
            })
        }

        // Check code expiry
        if (!isCodeNotExpired) {
            return Response.json({
                success: false,
                message: "Verification code has expired. Please request a new code."
            }, {
                status: 400
            })
        }

        // If both conditions are met, verify the user
        if (isCodeValid && isCodeNotExpired) {
            user.isVerified = true
            // Clear the verification code for security (use a placeholder since it's required)
            user.verifyCode = "VERIFIED"
            user.verifyCodeExpiry = new Date(0) // Set to epoch time to indicate expired
            await user.save()
            
            return Response.json({
                success: true,
                message: "Account verified successfully"
            }, {
                status: 200
            })
        }


    } catch (error) {
        console.error("Error during verification process:", error);
        return Response.json({
            success: false,
            message: "Internal server error during verification"
        }, {
            status: 500
        })
    }
}