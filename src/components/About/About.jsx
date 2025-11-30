import React from 'react'
import image2 from"../../assets/image2.png"
import './About.css'

const About = () => {
  return (
    <>
      <div className="about_container">
        <div className="about_left">
            <h2>Bringing you the <span>best</span> audio gear</h2>
            
            <p>Located at the heart of New York City, 
              Audiophile is the premier store for high end headphones,
              earphones, speakers, and audio accessories.
              We have a large showroom and luxury demonstration 
              rooms available for you to browse and experience
              a wide range of our products. Stop by our store to meet
              some of the fantastic people who make Audiophile
              the best place to buy your portable audio equipment.
            </p>
        </div>
        <div className="about_img">
            <img src={image2} alt="" />
        </div>
      </div>
    </>
  )
}

export default About
