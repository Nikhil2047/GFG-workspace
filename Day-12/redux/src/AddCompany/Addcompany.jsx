import React from 'react'
import { useState } from 'react';
import { useDispatch } from 'react-redux'
import {v4  as uuid} from "uuid";
import {addCompany} from "./../Slices/companySlice"
import "./Addcompany.css";

const Addcompany = () => {

  const [comapnyInfo,setCompanyInfo] = useState({
    id:uuid(),
    name:"",
    users:[],
  })

  const dispatch = useDispatch();

  const addData = ()=>{
    dispatch(addCompany(comapnyInfo));
    setCompanyInfo({
      id:uuid(),
      name:"",
      users:[],
    })
  }
  return (
    <div className='addCompany'>
    <div className="addCompany_formContainer">
    <h1>Add Company</h1>
    <input type='text' value ={comapnyInfo.id} disabled/>
    <input type='text' placeholder='Enter company name' value ={comapnyInfo.name} onChange={(e)=>{
      setCompanyInfo((currInfo)=>{
        return{
          ...currInfo,
          name:e.target.value,
        }
      })
    }}
    />
    <br />
    <button onClick={addData}>Add Company</button>

    </div>
    </div>
  )
}

export default Addcompany;