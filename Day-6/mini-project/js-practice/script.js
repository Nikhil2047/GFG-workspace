let body = document.querySelector("body");

let h1 = document.createElement("h1")
h1.innerText = "Welcome To My Gallery";
body.appendChild(h1);

let container = document.createElement("div");
container.classList.add("container");

let images = document.createElement("div");
images.classList.add("images");

let image2 = document.createElement("div");
image2.classList.add("image-2");

let img = document.createElement("img");
img.classList.add("all-image");
img.setAttribute("src","https://plus.unsplash.com/premium_photo-1765927690120-94a4484a90a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDV8Ym84alFLVGFFMFl8fGVufDB8fHx8fA%3D%3D");

let img2 = document.createElement("img");
img2.classList.add("all-image");
img2.setAttribute("src","https://images.unsplash.com/photo-1764377723685-31e60ed8e550?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDd8Ym84alFLVGFFMFl8fGVufDB8fHx8fA%3D%3D");

let img3 = document.createElement("img");
img3.classList.add("all-image");
img3.setAttribute("src","https://images.unsplash.com/photo-1765718444557-5f3c36619716?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE1fGJvOGpRS1RhRTBZfHxlbnwwfHx8fHw%3D");

let img4 = document.createElement("img");
img4.classList.add("all-image");
img4.setAttribute("src","https://images.unsplash.com/photo-1765871320521-7eb7c98a1061?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE2fGJvOGpRS1RhRTBZfHxlbnwwfHx8fHw%3D");

let img5 = document.createElement("img");
img5.classList.add("all-image");
img5.setAttribute("src","https://images.unsplash.com/photo-1765555294946-bdb10970c051?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIyfGJvOGpRS1RhRTBZfHxlbnwwfHx8fHw%3D");

let img6 = document.createElement("img");
img6.classList.add("all-image");
img6.setAttribute("src","https://plus.unsplash.com/premium_photo-1765927690120-94a4484a90a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDV8Ym84alFLVGFFMFl8fGVufDB8fHx8fA%3D%3D");

let img7 = document.createElement("img");
img7.classList.add("all-image");
img7.setAttribute("src","https://images.unsplash.com/photo-1764377723685-31e60ed8e550?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDd8Ym84alFLVGFFMFl8fGVufDB8fHx8fA%3D%3D");

let img8 = document.createElement("img");
img8.classList.add("all-image");
img8.setAttribute("src","https://images.unsplash.com/photo-1765718444557-5f3c36619716?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE1fGJvOGpRS1RhRTBZfHxlbnwwfHx8fHw%3D");

let img9 = document.createElement("img");
img9.classList.add("all-image");
img9.setAttribute("src","https://images.unsplash.com/photo-1765871320521-7eb7c98a1061?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE2fGJvOGpRS1RhRTBZfHxlbnwwfHx8fHw%3D");

let img10 = document.createElement("img");
img10.classList.add("all-image");
img10.setAttribute("src","https://images.unsplash.com/photo-1765555294946-bdb10970c051?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIyfGJvOGpRS1RhRTBZfHxlbnwwfHx8fHw%3D");

images.appendChild(img);
images.appendChild(img2);
images.appendChild(img3);
images.appendChild(img4);
images.appendChild(img5);

image2.appendChild(img6);
image2.appendChild(img7);
image2.appendChild(img8);
image2.appendChild(img9);
image2.appendChild(img10);

container.appendChild(images);
container.appendChild(image2);

body.appendChild(container);





