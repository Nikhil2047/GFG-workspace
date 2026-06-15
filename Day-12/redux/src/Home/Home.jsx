import React from 'react'
import { useState } from 'react';
import {v4 as uuid} from "uuid";
import "./Home.css";
import {useDispatch,useSelector} from "react-redux";
import {addUser} from '../Slices/userSlice';
import Company from '../Components/Company/Company';

const Home = () => {

    const [userInfo, setUserInfo] = useState({
        id: uuid(),
        name:"",
        email:"",
        contact:"",
        age:"",
        jobRole:"",
        companyId:"",
    });

    const dispatch = useDispatch();
    const companies = useSelector((state)=> state.CompaniesInfo.companies);

    const handleChange =(e)=>{
        const {name,value} = e.target;

        setUserInfo((currInfo)=>{
            return {
                ...currInfo,
                [name]:value,
            }
        })
    }

    const handleAdd =() =>{
        dispatch(addUser(userInfo))
        setUserInfo({
            id: uuid(),
            name:"",
            email:"",
            contact:"",
            age:"",
            jobRole:"",
            companyId:"",
        })
    };

    
  return (
    <div className='home'>
        <div className='home_container'>
            <div className='home_formContainer'>
                <div className='home_title'>Add User Info</div>
                <br />
                <input type="text" value={userInfo.id} disabled />
                <br />
                <input type="text" name="name" placeholder="Enter user's name" onChange={handleChange} value={userInfo.name} />
                <br />
                <input type="email" name="email" placeholder="Enter user's email" onChange={handleChange} value={userInfo.email} />
                <br />
                <input type="number" name="age" placeholder="Enter user's age" onChange={handleChange} value={userInfo.age} />
                <br />
                <input type="number" name="contact" placeholder="Enter user's conatct" onChange={handleChange} value={userInfo.contact} />
                <br />
                <input type="text" name="jobRole" placeholder="Enter user's role" onChange={handleChange} value={userInfo.jobRole} />
                <br />
                <select name="companyId" onChange={handleChange} value={userInfo.companyId} >
                    <option value="">Select a company</option>
                    {companies.map((company)=>{
                            return(
                                <option key={company.id} value={company.id}>{company.name}</option>
                            )
                        })}     
                </select>
                <br />
                <button onClick={handleAdd}>Add User</button>

            </div>

        </div>

    </div>
  )
}

export default Home