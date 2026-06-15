const mongoose = require("mongoose");

const url = ("mongodb+srv://Nikhil:DLQDg7QAUeppuqph@cluster0.ofkdlo5.mongodb.net/mini-user-management-project?appName=Cluster0")

const connectDB = async()=>{
    try {
        const conn = await mongoose.connect(url);
        console.log(`MongoDb connected : ${conn.connection.host}`)
    } catch (error) {
        console.log(error)
    }
}

module.exports = connectDB;