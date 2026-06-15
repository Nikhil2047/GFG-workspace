const mongoose = require("mongoose");

const url = "mongodb+srv://Nikhil:DLQDg7QAUeppuqph@cluster0.ofkdlo5.mongodb.net/task-management-system?appName=Cluster0";

const connectDB = async ()=>{
    try {
        const conn = await mongoose.connect(url);
        console.log(`MongoDB connected: ${conn.connection.host}`)
    } catch (error) {
        console.log(error)
    }
}

module.exports = connectDB;