import React,{useState} from 'react';
import "./Components/Table";
import Table from './Components/Table';

const App = () => {

  const [name,setName] = useState("");
  const [age,setAge] = useState("");
  const [email,setEmail] = useState("");
  const [contact,setContact] = useState("");

  const [users,setUsers]  = useState([]);
  const [userId,setUserId] = useState("");

  const [buttonst,setButtonSt] = useState("add");



  function handleSubmit(e){
    e.preventDefault();

    const users = {
      name,
      age,
      email,
      contact,
    }

    setUsers((currUser)=>{
      return [...currUser,users];
    })

    setName("");
    setEmail("");
    setAge("");
    setContact("");
  }

  function deleteUsers(id){
    setUsers((currUser)=>{
      let newUser = currUser.filter((user,index)=>{
        return index != id;
      });
      return newUser;
    })
  }

  function loadData(user,id){
    setUserId(id);
    setName(user.name);
    setEmail(user.email);
    setAge(user.age);
    setContact(user.contact);
    setButtonSt("Update info");
  }

  function updateUser(){
    const userInfo = {
      name,
      email,
      age,
      contact,
    }

    setUsers((currUser)=>{
      let newUsers = currUser.map((user,index)=>{
        if(index == userId){
          return userInfo;
        }
        return user;
      })
      return newUsers;
    })

    setName("");
    setEmail("");
    setAge("");
    setContact("");
    setButtonSt("add")
  }

  return (
    <div>
      <form>
        <input type="text" placeholder="Enter your name" required value={name} onChange={(event)=>setName(event.target.value)}/>
        <br/>
        <br/>
        <input type="email" placeholder="Enter your email" required value={email} onChange={(event)=>setEmail(event.target.value)}/>
        <br/>
        <br/>
        <input type="number" placeholder="Enter your age" required value={age} onChange={(event)=>setAge(event.target.value)}/>
        <br/>
        <br/>
        <input type="number" placeholder="Enter your contact" required value={contact} onChange={(event)=>setContact(event.target.value)}/>
        <br/>
        <br/>
        {
          buttonst == "add" ? (
            <button onClick={handleSubmit} type="submit" >Add info</button>
          ):(
            <button onClick={updateUser} type="submit" >Update info</button>
          )
        }
    </form>
    <Table users={users} deleteUsers={deleteUsers} loadData={loadData}/>
    </div>
  )
}

export default App;


