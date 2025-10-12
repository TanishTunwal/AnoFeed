import mongoose,{Schema,Document} from "mongoose";//for typesafety we used document

export interface Message extends Document{//data ka type define kar diya ki kis format me aayega
    content : string,
    createdAt : Date
}

const MessageSchema : Schema<Message> = new Schema({
    content : {
        type : String,
        required : true
    },
    createdAt : {
        type : Date,
        required : true,
        default : Date.now
    }
})

export interface User extends Document{
    username : string;
    email : string;
    password : string,
    verifyCode : string,
    verifyCodeExpiry : Date,
    isVerified : boolean,
    isAcceptingMessage : boolean,
    messages : Message[]
}

const UserSchema : Schema<User> = new Schema({//syntax kinda to use interface defined
    username : {
        type : String,
        required : [true, "Username is required"],//custom message if not there
        trim : true,
        unique : true
    },
    email : {
        type : String,
        required : [true, "Email is required"],
        unique : true,
        match : [ /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Please use a valid email address' ]
    },
    password: {
        type : String,
        required : [true, "Password is required"],
    },
    verifyCode : {
        type: String,
        required: [true, "Verify code is required"]
    },
    verifyCodeExpiry: {
        type: Date,
        required: [true, "Verify code expiry is required"]
    },
    isAcceptingMessage: {
        type: Boolean,
        required: [true, "isAcceptingMessage is required"],
        default: true
    },
    isVerified : {
        type : Boolean,
        default : false
    },
    messages: [MessageSchema]
});

//nextjs run on edge so may be running prev or may be first time 
const UserModel = mongoose.models.User as mongoose.Model<User> || mongoose.model<User>("User",UserSchema)

export default UserModel