import React from 'react'
import logo from "../../assets/shared/desktop/logo.svg"
import iconCart from "../../assets/shared/desktop/icon-cart.svg"
import { NavLink } from 'react-router-dom'
import "./Navbar.css"


const Navbar = () => {
  return (
    
    <div className='navbar'>
        <div className="nav_logo">
            <img src={logo} alt="logo image" />
        </div>
        <nav>
            <NavLink to='/'
             className={({ isActive }) => (isActive ? "active-link" : "nav-link")}>
                HOME
            </NavLink>

             <NavLink to='/earphones'
             className={({ isActive }) => (isActive ? "active-link" : "nav-link")}>
                EARPHONES
            </NavLink>

             <NavLink to='/speakers'
             className={({ isActive }) => (isActive ? "active-link" : "nav-link")}>
                SPEAKERS
            </NavLink>

             <NavLink to='/headphones'
             className={({ isActive }) => (isActive ? "active-link" : "nav-link")}>
                HEADPHONES
            </NavLink>
        </nav>
      
      
      <div className="cart_img">
        <img src={iconCart} alt="" />
      </div>
      <hr/>
    </div>
  )
}

export default Navbar
