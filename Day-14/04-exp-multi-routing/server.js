const express = require("express");

const v1ApiRouter = require("./routes/v1")

const app = express();

app.use("/api/v1",v1ApiRouter)

app.listen(9090,()=>{
    console.log("Server is up and running...")
})