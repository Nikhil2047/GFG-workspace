class stud{
    constructor(name,age,email,contact){
        this.name = name,
        this.age = age,
        this.email = email,
        this.contact = contact
    }

  

}

let arr = [
    {
        name:"nikhil",
        age:21,
        email:"nikhil@gmail.com",
        contact:897483
    },
    {
        name:"Adi",
        age:20,
        email:"",
        contact:6895498549
    },
    {
        name:"Anand",
        age:23,
        email:"hfxuhf@gmail.com",
        contact:83445345
    },

]

  print(){
    console.log(`${this.name} is of age ${this.age}`)
}