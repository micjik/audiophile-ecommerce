import React from 'react'
import heroImg from "../../assets/hero-header.png"
import './Hero.css'
const Hero = () => {
  return (
    <div className="hero_container">
      <div className="hero_left">
      <h3>New product</h3>
      <h1>XX99 MARK || HEADPHONES</h1>
      <p>Experience natural lifelike audio and
         exceptional build quality made for the
         passionate music enthusiast
      </p>
      <div className="btn-btn">
        <button>See product</button>
      </div>

      </div>
      <div className="hero_right">
        <img src={heroImg} alt="" />
      </div>
    </div>
  )
}

export default Hero
