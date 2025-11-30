import React from 'react'
import speaker from "../../assets/home/tablet/image-speaker-zx9.png"
import earphone from "../../assets/home/desktop/image-earphones-yx1.jpg"
import './Feature.css'

const Feature = () => {

    
  return (
    <div>
      <div className="feature_container">
        <div className="top_feature">
            <div className="feature_img">
                <img src={speaker} alt="" />
            </div>
            <div className="feature_title">
                <h2>ZX9 <span>SPEAKER</span></h2>
                <p>Upgrade to premium speakers that are phenomenally built to deliver
                    truly remarkable sound
                </p>
                <div className="btn">
                    <button>SEE PRODUCT</button>
                </div>
            </div>
        </div>
        <div className="feature_center" >
            <div className="feature_text">
                <h2>ZX7  SPEAKER</h2>
                <div className="btn_2">
                 <button>SEE PRODUCT</button>
                </div>
            </div>
            
        </div>
        <div className="feature_bottom">
            <div className="feature_bottom_img">
              <img src={earphone} alt="" />
            </div>
            <div className="feature_bottom_title">
                <h2>YX1 earphones</h2>
                <div className="btn_3">
                    <button>SEE PRODUCT</button>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Feature
