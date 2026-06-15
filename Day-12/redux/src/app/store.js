import {configureStore} from "@reduxjs/toolkit";
import usersReducer from "../Slices/userSlice";
import companyReducer from "../Slices/companySlice";


const store = configureStore({
    reducer:{
        userInfo:usersReducer,
        CompaniesInfo:companyReducer,
    }
})

export default store;