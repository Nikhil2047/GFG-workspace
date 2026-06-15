
let clock = document.createElement("div")
clock.classList.add("clock");


function showtime(){
    const date = new Date();
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let session = "AM";

    if(hours == 0){
        hours = 12;
    }else if(hours == 12){
        session = "PM"
    }else if(hours > 12){
        hours -= 12;
        session = "PM"
    }

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    let time = `${hours}:${minutes}:${seconds}:${session}`;

    let clock = document.querySelector(".clock");
    clock.innerText = time
    
}

let body = document.querySelector("body");
body.appendChild(clock);

setInterval(()=>{
    showtime()
},1000)



