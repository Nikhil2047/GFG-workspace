import React from 'react'
import { useSelector } from 'react-redux';
import Company from "../../src/Components/Company/Company";

const Companies = () => {
  const companies = useSelector((state)=> state.CompaniesInfo.companies);

  return (
    <div className='companies'>
      <div className="companies_title"><h1>Companies</h1></div>
      <div className="companies_container">
        {companies.map((company)=>{
          return(
            <Company
            key={company.id}
            {...company}/>
          )
        })}
      </div>
    </div>
  )
}

export default Companies;