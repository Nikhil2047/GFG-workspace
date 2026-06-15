document.querySelector("h1").innerText = "Hello world";
document.getElementById("css").innerText = "Stylesheet"

const fruits = ["Apple","Mango","Orange","Grapes"];

const div = document.createElement("div");

fruits.forEach((fruit,index)=>{
    let h1 = document.createElement("h1")

    h1.innerText = `${index + 1}.  ${fruit}`

    div.appendChild(h1)
})

let body = document.querySelector("body");
body.appendChild(div);