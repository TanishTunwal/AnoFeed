import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { z } from 'zod'
import { usernameValiation } from "@/schemas/signUpSchema";

//it was string not obj so we converted first into one then normal for GET Request part
const usernameQuerySchema = z.object({
    username : usernameValiation
})

// GET → query params only. URL-> request.url
// POST/PUT → body only. .json()

export async function GET(request : Request) {
    await dbConnect();

    try {
        const {searchParams} = new URL(request.url)
        const queryParams = {// zod requires obj to safe parse so we were sending direct json directly
            username : searchParams.get('username')
        }

        //validate by zod
        const result = usernameQuerySchema.safeParse(queryParams)
        // console.log(result);
        if(!result.success) {
            const usernameErrors = result.error.format().username?._errors || []
            return Response.json({
                success: false,
                message: usernameErrors.length > 0 ? usernameErrors.join(', ') : "Invalid query parameters",
                errors: result.error.format()
            }, {
                status: 400
            })
        }

        const {username} = result.data

        const existingVerifiedUser = await UserModel.findOne({
            username,
            isVerified: true
        })

        if(existingVerifiedUser) {
            return Response.json({
                success: false,
                message: "Username is already taken"
            }, {
                status: 409 // 409 Conflict for resource already exists
            })
        }

        return Response.json({
            success: true,
            message: "Username is Unique"
        }, {
            status: 200 // Fixed: was 500, should be 200 for success
        })
        
        
    } catch (error) {
        console.error("Error checking username availability:", error);
        return Response.json({
            success: false,
            message: "Internal server error while checking username"
        }, {
            status: 500
        })
    }
}