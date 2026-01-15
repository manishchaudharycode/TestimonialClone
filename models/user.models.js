import mongoose from "mongoose";
import jwt from "jsonwebtoken"

const userSchema = new mongoose.Schema(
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