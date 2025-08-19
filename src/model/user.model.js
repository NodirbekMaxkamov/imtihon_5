import {model,Schema} from "mongoose";

export const userSchema = new Schema({
    firstname:{
        type:String,
        required:true,
        trim:true
    },
    lastname:{
        type:String,
        required:true,
        trim:true
    },
    username:{
        type:String,
        required:true,
        trim:true,
        toLowerCase:true
    },
    email:{
        type:String,
        required:true,
        match: /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i,
        unique:true
    },
    password:{
        type:String,
        required:true,
        trim:true,
        minLength:[8,"Password has to be at least 8 characters"]
    },
    age:{
        type:Number,
        required:true,
        min:[18,"User has to be at least 18 years old"]
    },
    gender:{
        type:String,
        enum:{
            values:["male","female"],
            message:"Invalid gender !"
        },
        required:true
    },
    otp:{
        type:String,
        required:false,
        trim:true
    },
    otpTime:{
        type:String,
        required:true,
        trim:true
    },
    isVerified:{
        type:Boolean,
        required:false,
        default:false
    }
},
{
    versionKey:false,
    timestamps:true
})

export default model("users",userSchema)