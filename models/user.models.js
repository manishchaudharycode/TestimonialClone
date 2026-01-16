import mongoose from "mongoose";
import jwt from "jsonwebtoken"

const UserSchema = new mongoose.Schema(
    {
        name:{
            type:string,
            required: true
        },
        
        email:{
            type:String,
            unique: true,
            lowercase: true,
            required:true,
            trim: true
        },

        password:{
            type:String,
            required:true,
            trim:true
        }
    }
)

const User = mongoose.model("users", UserSchema)