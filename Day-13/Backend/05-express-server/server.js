const express = require("express")
const path = require("path")

const app = express();

app.get("/",(req,res)=>{
    res.send("API is running");
})

app.get("/hello",(req,res)=>{
    res.send("<h1>This is hello route</h1>");
})

app.get("/test",(req,res)=>{
    res.sendFile(path.resolve("html","index.html"))
})

app.use((req,res)=>{
    res.send("<h1>404 page not found</h1>");
})

app.listen(8000,()=>{
    console.log("Server is up and running")
})
