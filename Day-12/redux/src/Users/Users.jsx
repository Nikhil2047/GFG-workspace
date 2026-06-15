import React from 'react'
import { useSelector } from 'react-redux'
import User from '../User/User';


const Users = () => {
  const users = useSelector((state)=> state.userInfo.users);
  console.log(users)
  
  return (
    <div>
      Users
    </div>
  )
}

export default Users