import { getServerSession } from "next-auth";//uses to make session with backend so that we can get id and username stuff
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { User } from "next-auth";
import mongoose from "mongoose";

//getting all the message that user have
export async function GET(request : Request) {
    await dbConnect()

    const session = await getServerSession(authOptions)
    const user : User = session?.user as User//assert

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

    const userId = new mongoose.Types.ObjectId(user._id)
    
    try {
        const user = await UserModel.aggregate([//the answer why we are typing user[0].messages
            {
                $match : {
                    _id : userId 
                }
            },
            {
                $unwind : '$messages'
            },
            {
                $sort : {'messages.createdAt' : 1}//this may cause error
            },
            {
                $group : {
                    _id : "$_id",
                    messages : {
                        $push : '$messages'
                    }
                }
            }
        ])

        if(!user || user.length === 0) {
                return Response.json(
                {
                    success : false,
                    message : "User not Found"
                },
                {
                    status : 401
                }
            )
        }

        return Response.json(
            {
                success : true,
                message : user[0].messages// is important we send the data like this
            },
            {
                status : 200
            }
        )

    } catch (error) {
        console.log("Something went wrong while getting the messages");
        
         return Response.json(
            {
                success : false,
                message : "Something went Wrong"
            },
            {
                status : 500
            }
        )
    }
}