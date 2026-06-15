import React from 'react'
import "./Navbar.css";
import {Link} from "react-router";

const Navbar = () => {
  return (
    <nav className="navbar">
        <div className='container'>
            <h1>Payroll Management</h1>
            <div className='navbar_container'>
                <Link to="/">Home</Link>
                <Link to="/company">Companies</Link>
                <Link to="/addcompany">AddCompanies</Link>
                <Link to="/users">Users</Link>
            </div>
        </div>
    </nav>
  )
}

export default Navbar;