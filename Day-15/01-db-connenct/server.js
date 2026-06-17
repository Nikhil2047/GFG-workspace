const express = require("express")

const mongoose = require("mongoose");

const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json())

const url =process.env.DATABASE_URI;

mongoose.connect(url);

const User = mongoose.model("users",{
    name:String,
    age:Number,
    email:String,
    phone:Number
})

app.post("/add",async(req,res)=>{
    const user = await User.create(req.body);
    res.json(user)
})

app.get("/all",async(req,res)=>{
    const users = await User.find();
    res.json(users);
})

app.put("/update/:id",async(req,res)=>{
    const newData = await User.findByIdAndUpdate(req.params.id,req.body,{new:true})
    res.json(newData)
})

app.delete("/delete/:id",async(req,res)=>{
    await User.findByIdAndDelete(req.params.id)
    res.json({msg:"Data deleted"})
})

app.listen(8080,()=>{
    console.log("Server is up and running...")
})