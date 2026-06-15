const data = [
    {
        name:"Nikhil",
        age:21,
    },
    {
        name:"Aditya",
        age:20,
    },
    {
        name:"Anand",
        age:19,
    },
];

const response = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve(data);
        reject({msg:"Sorry data not found..."})
    },2000)
})

// response.then((users)=>{
//     console.log("Resolved - ",users);
// }).catch((err)=>{
//     console.log("Rejected - ",err);
// }).finally(()=>{
//     console.log("Promise is done");
// });

// ASYNC AWAIT :

const getResponse = async ()=>{
    try{
        const users = await response;
        console.log("Resolved ",users);
    }catch(err){
        console.log("Rejected - ",err)
    }finally{
        console.log("Promise is done")
    }
}

getResponse();