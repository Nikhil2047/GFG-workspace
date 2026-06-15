import Card from "./Card";
import "./App.css";

function App(){

  const users = [
    {
      hobby:"Focusing",
      name:"Patterson johnson",
      bio:"Full Stack maker & UI/UX Designer, love hip hop music Author of building UI ",
      team:"MerakiTeam",
      address:"California",
      email:"patterson@gmail.com",
    },

  ]

  return (
  <div>
    {users.map((user,index)=>{
      return <Card key={index} hobby={user.hobby} name={user.name} bio={user.bio} team={user.team} address={user.address} email={user.email}/>
    })}
  </div>
)

}


  
export default App;