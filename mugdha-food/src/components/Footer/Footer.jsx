import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer" id="contact">
      <div className="footer-content">

        <div className="footer-section">
          <h3>Mugdha Foodie</h3>
          <p>Delicious food delivered to your doorstep.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="#explore-menu">Menu</a>
          <a href="#food-display">Dishes</a>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Phone: 99999-88888</p>
          <p>Email: info@mugdhafoodie.com</p>
        </div>

      </div>

      <hr />
      <p className="footer-bottom">© 2025 Mugdha Foodie. All Rights Reserved.</p>
    </div>
  );
};

export default Footer;
