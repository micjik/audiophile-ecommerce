import React from 'react'
import headphone from "../../assets/headphone.png"
import earphone from "../../assets/earphone.png"
import speaker from "../../assets/speaker.png"
import iconArrow from "../../assets/shared/desktop/icon-arrow-right.svg"

import './Display.css'

const Display = () => {
  return (
    <div className='display_container'>
      <div className="display_item">
        <div className="display_img">
            <img src={headphone} alt="" />
        </div>
       <h5>Headphones</h5>
       <div className="shop active">
        <span>Shop</span>
        <img src={iconArrow} alt="" />
       </div>
        
      </div>
      <div className="display_item">
        <div className="display_img">
            <img src={speaker} alt="" />
        </div>
       <h5>Speakers</h5>
       <div className="shop">
        <span>Shop</span>
        <img src={iconArrow} alt="" />
       </div>
        
      </div>
      <div className="display_item">
        <div className="display_img">
            <img src={earphone} alt="" />
        </div>
       
       <h5>Earphones</h5>
       <div className="shop">
        <span>Shop</span>
        <img src={iconArrow} alt="" />
       </div>
        
      </div>
    </div>
  )
}

export default Display
