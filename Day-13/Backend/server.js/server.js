const http = require("http")

 
const server = http.createServer((request,response)=>{  // createServer = it is use to create servers 
    if(request.url ==="/hello"){
        response.write("<h1>This is from hello route</h1>")
        response.end();
        return;
    }
    response.write("<h1>I am from server</h1>")
})

server.listen(8080,()=>{ // server.listen = it is used to run our server on perticular localhost port
    console.log("Server is up and running....")
})