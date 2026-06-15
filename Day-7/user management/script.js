let nameInp = document.querySelector("#name");
let emailInp = document.querySelector("#email");
let ageInp = document.querySelector("#age");
let contactInp = document.querySelector("#contact");

let addBtn = document.querySelector("#Addinfo");
const tbody = document.querySelector("tbody")

let users = [];

let updateIndex = "";

addBtn.addEventListener("click",function(e){
    e.preventDefault();
    const user = {
        name : nameInp.value,
        email : emailInp.value,
        age : ageInp.value,
        contact : contactInp.value,
    }
    
    if(this.innerHTML == "Add info"){
        users.push(user);
        }else{
            users=users.map((value,index)=>{
                if(index == updateIndex){
                    return user
                }
                return value;
            })
        addBtn.innerText = "Add info";
    }


    updateTables()
})

function renderData(){
    users.forEach((user,index)=>{
        const row = document.createElement("tr");
        const name = document.createElement("td");
        const email = document.createElement("td");
        const age = document.createElement("td");
        const contact = document.createElement("td")
        

        const buttons = document.createElement("div")
        const updateBtn = document.createElement("button")
        const deletBtn = document.createElement("button")

        buttons.appendChild(updateBtn);
        buttons.appendChild(deletBtn);

        deletBtn.innerText = "Delete";
        updateBtn.innerText = "Update";

        row.classList.add("row")

        deletBtn.addEventListener("click",()=>{
            removeUser(index);
        })

        updateBtn.addEventListener("click",()=>{
            nameInp.value=user.name;
            emailInp.value=user.email;
            ageInp.value=user.age;
            contactInp.value=user.contact;

            addBtn.innerText = "Update info";
            updateIndex = index;

        })

        name.innerText = user.name;
        email.innerText = user.email;
        age.innerText = user.age;
        contact.innerText = user.contact;

        row.appendChild(name)
        row.appendChild(email);
        row.appendChild(age);
        row.appendChild(contact);

        row.appendChild(buttons);
        tbody.appendChild(row);
    })
}

function removeUser(idx){
    users = users.filter((user,index)=>{
        return index != idx;
    })
    updateTables();
}

function updateTables(){
    reset()
    tbody.innerHTML = ""
    renderData()
}

function reset(){
    nameInp.value=""
    emailInp.value=""
    ageInp.value=""
    contactInp.value=""
}