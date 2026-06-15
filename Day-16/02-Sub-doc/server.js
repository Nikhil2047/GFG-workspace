const express = require("express")

const app = express();

const connectDB = require("./config/db")

const userRouter = require("./routes/user")

connectDB();

app.use(express.json())


app.use("/users",userRouter)

app.listen(9090,()=>{
    console.log("Server is up and running...")
})