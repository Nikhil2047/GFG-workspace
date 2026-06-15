import React from 'react'

const Table = ({users,deleteUsers,loadData}) => {
  return (
    <div>
      <table>
        <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Contact</th>
            </tr>
        </thead>
        <tbody>
            {
              users.map((user,index)=>{
                return (
                  <tr key={index}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.age}</td>
                    <td>{user.contact}</td>
                    <td>
                      <button onClick={()=>{loadData(user,index)}}>Update</button>
                      <button onClick={()=>{deleteUsers(index)}}>Delete</button>
                    </td>
                  </tr>
                )
              })
            }
        </tbody>
    </table>
    </div>
  )
}

export default Table;