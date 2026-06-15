const mongoose = require("mongoose");

const usersSchema = new mongoose.Schema(
    {
        
        name:{
            type:String,
            required:true,
        },
        email:{
            type:String,
            required:true,
            unique:true,
        },
        age:{
            type:Number,
            required:true
        },
        role:{
            type:String,
        },
        createdAt:{
            default:Date,
            
        }
    },
    {timestamps:true}

)

const User  = mongoose.model("users",usersSchema);

module.exports = User;