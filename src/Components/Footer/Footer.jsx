import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer'id='footer'>
        <div className="footer-containt">
            <div className="footer-containt-left">
              <img  className='tomato'src={assets.logo} alt="" />
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Placeat est voluptatem earum nobis maiores, in nihil atque voluptate, asperiores iusto, temporibus vero maxime vitae necessitatibus dolor exercitationem rerum fugit esse.</p>
              <div className="footer-social-icon">
                <img src={assets.facebook_icon} alt="" /><img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon}alt="" />
              </div>
            </div>
            <div className="footer-containt-center">
                <h2>Company</h2>
                <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li></ul>
            </div>
            <div className="footer-containt-right">
                <h2>Get in touch</h2>
                <ul><li>0000000000</li>
                <li>dumy0310@gmail.com</li></ul>
            </div>

        </div>
      <hr />
      <p className="footer copyright">© 2025 Saniya Mujawar. All rights reserved. This website is protected by copyright.</p>
    </div>
  )
}

export default Footer
