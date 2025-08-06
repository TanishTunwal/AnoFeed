import mongoose from "mongoose";

type ConnectionObject = {
    isConnected?: number
}

const connection : ConnectionObject = {

}

async function dbConnect() : Promise<void> {//void because we dont care the type of data we are getting     
    if(connection.isConnected) {//is already connection there performance improvement
        console.log("Already Connect to DataBase");
        return
    }

    try {
        const db = await mongoose.connect(process.env.MONGO_URI || "",{} )
        console.log(db);
        console.log(db.connections);
        
        connection.isConnected = db.connections[0].readyState

        console.log("DB connected successfullt");
        
    } catch (error) {
        console.log("DB connection failed" + error);
        
        process.exit(1)
    }
}

export default dbConnect