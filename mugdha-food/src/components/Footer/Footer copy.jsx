import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
             <div className="footer-content-left">
                 <img src={assets.logo} alt='' className='footer-logo' />
                <p>MugDha food : Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings and elevate your dining expertise,one delicious meal at a time.</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
             </div>
             <div className="footer-content-center">
               
                <h2>Company</h2>
                <ul>
                   <li>Home</li>
                   <li>About us</li>
                   <li>Delivery</li>
                   <li>Privacy policy</li>
                </ul>

                </div>
               <div className="footer-content-right">
                <h2>GET IN TUCH</h2>
                <ul>
                    <li>8520004734</li>
                    <li>contact@tomato.com</li>
                </ul>
               </div>  
       
        </div>
        <hr/>
        <p className='footer-copyright'>Copyrights 2026 @ mugdhafoodie.com - All Right Reserved.</p>
        </div>
  )             
}

export default Footer