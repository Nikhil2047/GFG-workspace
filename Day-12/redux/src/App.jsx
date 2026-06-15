import React, { useEffect } from 'react'
import {BrowserRouter,Routes,Route} from "react-router";
import Navbar from "./Components/Navbar";
import Home from "./Home/Home";
import Comapany from "./Companies/Companies"
import AddComapany from "./AddCompany/Addcompany"
import Users from "./Users/Users";
import { useDispatch } from 'react-redux';
import { setCompanies } from './Slices/companySlice';
import { setUsers } from './Slices/userSlice';


const App = () => {
  const disptach = useDispatch();

  useEffect(()=>{
    const users = localStorage.getItem("users");
    const companies  = localStorage.getItem("companies");

    if(users){
      disptach(setUsers(JSON.parse(users)))
    }

    if(companies){
      disptach(setCompanies(JSON.parse(companies)))
    }
  })
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/company' element={<Comapany/>}/>
        <Route path='/addcompany' element={<AddComapany/>}/>
        <Route path='/users' element={<Users/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App