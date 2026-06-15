const express = require("express");
const connectDB = require("./config/db");
const apiRouter = require("./routes")

const app = express()

connectDB();

app.use(express.json())

app.use("/api",apiRouter);

app.listen(8000,()=>{
    console.log("servver is up and runnig....")
})