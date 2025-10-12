import { getServerSession } from "next-auth";//uses to make session with backend so that we can get id and username stuff
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { User } from "next-auth";
import mongoose from "mongoose";

//getting all the message that user have
export async function DELETE(request : Request,{params} : {params : {messageid : string}} ) {//check the params type its weird
    const messageId = params.messageid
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

    try {
        const updatedResult = await UserModel.updateOne(
            {_id : user._id},
            {
                $pull :  {
                    messages : {
                        _id : messageId
                    }
                }
            }
             
        )

        if(updatedResult.matchedCount == 0) {
            return Response.json(
                {
                    success : false,
                    message : "Not found or already deleted"
                },
                {
                    status : 401
                }
            )
        }

         return Response.json(
                {
                    success : false,
                    message : "Message Deleted"
                },
                {
                    status : 200
                }
            )
    } catch (error) {
        console.log("Error while deleting message Route",error)
         return Response.json(
                {
                    success : false,
                    message : "Error While deleting Message"
                },
                {
                    status : 500
                }
            )
    }

    
}