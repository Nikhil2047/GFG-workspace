const fs = require("fs");

// TO CREATE FILE:-
// fs.writeFile("new.txt","New Updated Content",(err)=>{
//     if(err){
//         console.log(err);
//     }
//     console.log("File Created")
// })     

// TO UPDATE THE FILE:-
// fs.appendFile("new.txt",". I'm a bot",(err)=>{
//     if(err){
//         console.log(err)
//     }
//     console.log("File Updated")
// })

// TO READ THE FILE:-
// fs.readFile("new.txt","utf-8",(err,data)=>{
//     if(err){
//         console.log(err)
//     }
//     console.log(data)
// })

// TO DELETE THE FILE:-
fs.unlink ("new.txt",(err)=>{
    if(err){
        console.log(err)
    }
    console.log("File deleted")
})

