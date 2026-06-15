import React from 'react'
import { useSelector,useDispatch } from "react-redux";
import User from "../../User/User";
import { deleteCompany } from '../../Slices/companySlice';
import { deleteUsers } from '../../Slices/userSlice';


const Company =({id,name})=>{
    const usersInfo = useSelector((state)=>state.userInfo.users);

    // const userInfo = (id)=>{
    //     const user = usersInfo.find((user)=>user.id === id);
    //     return user;
    // }

    const usersData = usersInfo.filter((user)=> user.companyId == id)

    const dispatch = useDispatch()

    const removeCompany = ()=>{
        dispatch(deleteCompany(id))
        dispatch(deleteUsers(id))

    }

  return (
    <div className='company'>
        <h2>
            Id:  <span>{id}</span>
        </h2>
        <h3>
            Name:  <span>{name}</span>
        </h3>
        
        <div>
            {usersData.map((user)=>{
                return <User key={user.id} {...user}/>
            })}
        </div>
        <button onClick={removeCompany} >Delete</button>
    </div>
  )
}

export default Company