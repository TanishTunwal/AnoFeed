import { getServerSession } from "next-auth";//uses to make session with backend so that we can get id and username stuff
import { AuthOptions } from "next-auth";//require auth option 
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { User } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import { acceptingMessageSchema } from "@/schemas/acceptingMessageSchema";

//to update the status of whether user is accepting the message or not
export async function POST(request : Request) {
    await dbConnect()

    const session = await getServerSession(authOptions)
    const user : User = session?.user as User//assert

    if(!session || !session.user) {
        return Response.json(
            {
                success : false,
                message : " User Not Authenticated"
            },
            {
                status : 400
            }
        )
    } 

    const userId = user._id;
    const body= await request.json()
    const result = acceptingMessageSchema.safeParse(body)
    if (!result.success) {
        return Response.json({
            success: false,
            message: "Invalid input data",
            errors: result.error.format()
        }, {
            status: 400
        })
    }

    const { acceptingMessage } = result.data

    try {
        const updatedUser = await UserModel.findByIdAndUpdate(
            userId,
            {
                isAcceptingMessage: acceptingMessage
            },
            {new : true}//ensure that in return we get the last updated value
        )

        if(!updatedUser) {
            return Response.json(
                {
                    success: false,
                    message: "Unable to update user status"
                },
                {
                    status: 404   
                }
            )
        }

        return Response.json(
                {
                    success: true,
                    message: "Message acceptance status updated successfully",
                    updatedUser
                },
                {
                    status : 200   
                }
            )

    } catch (error) {
        console.log("failed to udpate the user status to accept message");       
        return Response.json({
            success: false,
            message: "failed to udpate the user status to accept message"
        }, {
            status: 500
        })
    }
}

//to check what is the status of the isMessageAccepting
export async function GET(request : Request) {
    await dbConnect()

    const session = await getServerSession(authOptions)
    const user : User = session?.user as User//assertion

    if(!session || !session.user) {
        return Response.json(
            {
                success : false,
                message : "Not Authenticated"
            },
            {
                status : 400
            }
        )
    } 

    const userId = user._id
    try {
        const foundUser = await UserModel.findById(userId)

        if(!foundUser) {
            return Response.json(
                {
                    success: false,
                    message: "User not found"
                },
                {
                    status: 404
                }
            )
        }

        return Response.json(
            {
                success: true,
                message: "User found successfully",
                isAcceptingMessage: foundUser.isAcceptingMessage
            },
            {
                status: 200
            }
        )
    } catch (error) { 
        return Response.json({
            success: false,
            message: "Error while getting Acceptance status"
        }, {
            status: 500
        })
    }
}
