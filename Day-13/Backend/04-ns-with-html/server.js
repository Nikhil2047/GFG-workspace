const http = require("http");
const fs = require("fs");

const server = http.createServer((req,res)=>{
    fs.readFile("index.html",(err,data)=>{
        if(err){
            res.write("<h1>Sorry, Something went wrong</h1>");
            return res.end();
        }
        res.write(data);
        res.end()
    })
})

server.listen(8080,()=>{
    console.log("Server is up and running")
})