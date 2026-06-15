import { useState } from "react";

function App(){

  let [num,setNum] = useState(0);

  function updateNum(){
    setNum((currNum)=>{
      return currNum + 1;
    })
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={updateNum}>Update</button>
    </div>
  )
}

export default App;