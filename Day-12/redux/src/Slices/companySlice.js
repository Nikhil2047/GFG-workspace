import {createSlice} from "@reduxjs/toolkit";

const initialState ={
    companies: [],
}

const companySlice = createSlice({
    name:"companies",
    initialState,
    reducers:{
        setCompanies:(state,action)=>{
            state.companies = action.payload
        },
        addCompany:(state,action)=>{
             let newData = [...state.companies,action.payload];
            localStorage.setItem("companies",JSON.stringify(newData))
            state.companies = newData;
        },
        deleteCompany:(state,action)=>{
            const newCompanies = state.companies.filter((company)=>{
                return company.id !== action.payload;
            });
            localStorage.setItem("companies",JSON.stringify(newCompanies))
            state.companies = newCompanies;
        }
    }
})

export const {addCompany,deleteCompany,setCompanies} = companySlice.actions;

export default companySlice.reducer;