import React from 'react'
import logo from "../../assets/shared/desktop/logo.svg"
import twitter from "../../assets/shared/desktop/icon-twitter.svg";
import instagram from "../../assets/shared/desktop/icon-instagram.svg"
import facebook  from "../../assets/shared/desktop/icon-facebook.svg"
import { NavLink } from 'react-router-dom';
import './Footer.css'

import './Footer.css'

const Footer = () => {
  return (
    <div className='footer_container'>
        <div className="main_footer">
      <div className="footer_left">
        <img src={logo} alt="" />
        <div className="footer_text">
            <p>
                Audiophile is an all in one stop to fulfill your audio needs. 
                We're a small team of music lovers and sound specialists who
                are devoted to helping you get the most out of personal audio.
                Come and visit our demo facility - we’re open 7 days a week
            </p>
        </div>
      </div>
      <div className="footer_right">

        <div className="nav_links">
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
            </div>
            <div className="socials">
               <img src={facebook} alt="" />
               <img src={twitter} alt="" />
               <img src={instagram} alt="" />
            </div>

      </div>
      </div>
      <div className="copyright">
      <p>copyright 2021. all right reserved</p>
      </div>
      
    </div>
  )
}

export default Footer
