import {createSlice} from "@reduxjs/toolkit";


const initialState = {
    users: [],
};


const usersSlice = createSlice({
    name:"users",
    initialState,
    reducers:{
         setUsers:(state,action)=>{
            state.users = action.payload
        },
        
        addUser:(state,action) =>{
            let newData = [...state.users,action.payload];
            localStorage.setItem("users",JSON.stringify(newData))
            state.users = newData;
        },
        deleteUsers:(state,action)=>{
            const newUsers = state.users.filter(
                (user)=>user.companyId != action.payload
            )
            localStorage.setItem("users",JSON.stringify(newUsers))
            state.users = newUsers;
        }
    }
})

export const {addUser,deleteUsers,setUsers} = usersSlice.actions

export default usersSlice.reducer