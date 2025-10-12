import mongoose from "mongoose";

type ConnectionObject = {
    isConnected?: number//optional if comes then will be in number format
}

const connection : ConnectionObject = {

}

async function dbConnect() : Promise<void> {//void because we dont care the type of data we are getting     
    if(connection.isConnected) {//is already connection there performance improvement
        console.log("Already Connect to DataBase");//important as can lead to database chocking
        return
    }

    try {
        const db = await mongoose.connect(process.env.MONGO_URI || "",{} )//{} not nessary are some option which we can pass study them once
        
        connection.isConnected = db.connections[0].readyState

        console.log("DB connected successfully");
        
    } catch (error) {
        console.log("DB connection failed " , error);
        process.exit(1);//make sure to exit gracefully 
    }
}

export default dbConnect