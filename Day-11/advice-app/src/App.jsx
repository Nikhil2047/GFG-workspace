
import { useState,useEffect } from 'react';
import {Bars} from "react-loader-spinner";



const App = () => {
  const [advice,setAdvice] = useState("No Advice");
  const [loading,setLoading] = useState(true);

  const getAdvice = async ()=>{
    try {
      const response = await fetch("https://api.adviceslip.com/advice");
      const data = await response.json();
      setAdvice(data.slip.advice);
    } catch (error) {
      alert("Something went wrong");
      setAdvice("Try after sometime");     
    }finally{
      setLoading(false)
    }
  };

  useEffect(()=>{
    let isMounted = true;

    const load = async () =>{
      if(!isMounted){
        return;
      }
      setLoading(true);
      await getAdvice();
    };

    load();

    return ()=>{
      isMounted = false;
    };

  },[]);

  if (loading){
    return(
      <div className='loader'>
        <Bars
      height="80"
      width="80"
      color="#4fa94d"
      ariaLabel="bars-loading"
      wrapperStyle={{}}
      wrapperClass=""
      visible={true}
      />
      </div>
    )
  }
  return (
    <div className='advice'>
      <h1 >{advice}</h1>
      <button className='btn' onClick={getAdvice}>Get Advice</button>
    </div>
  )
}

export default App;