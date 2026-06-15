const express = require("express");

const path = require("path");

const app = express();

app.use("/photos",express.static("images"))
app.use("/css",express.static("css"))

app.get("/",(req,res)=>{
    res.sendFile(path.resolve("html","index.html"))
})

app.listen(6060,()=>{
    console.log("Server is Running....")
})