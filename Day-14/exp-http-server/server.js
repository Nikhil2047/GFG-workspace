const express = require("express")

const app = express();

app.get("/",(req,res)=>{
    res.send("GET ROUTE is running")
})

app.post("/",(req,res)=>{
    res.send("POST ROUTE is running")
})

app.put("/",(req,res)=>{
    res.send("PUT ROUTE is running")
})

app.patch("/",(req,res)=>{
    res.send("PATCH ROUTE is running")
})

app.delete("/",(req,res)=>{
    res.send("DELETE ROUTE is running")
})

app.listen(8080,()=>{
    console.log("Server is running...")
})