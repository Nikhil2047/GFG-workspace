import React from 'react'
import { useParams } from 'react-router'

const Profile = () => {

  const {id,name} = useParams();

  return (
    <div>
      <h1>UserID = {id}
        <br />
        UserName = {name}</h1>
    </div>
  )
}

export default Profile