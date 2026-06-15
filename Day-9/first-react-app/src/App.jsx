import About from "./About";
import "./App.css";

function App(){

  const users = [
    {
      name:"Nikhil",
      age:21,
    },
    {
      name:"Aditya",
      age:22,
    },
    {
      name:"Anand",
      age:29,
    },
    {
      name:"Kartik",
      age:24,
    },
  ]

  return <div>
  <h1 className="app__header">Hello World</h1>
  {/* <About name="Nikhil" age="21"/> */}
  {
    users.map((user,index)=>{
      return <About key={index} name={user.name} age={user.age}/>
    })
  }
  </div>
  
}

export default App;
