import React, { useContext, useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { assets } from "../../assets/assets";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");

  // Read token + logout function from StoreContext
  const { getTotalCartCount, token, setToken, theme, setTheme } = useContext(StoreContext);

  const cartCount = getTotalCartCount();

  // Logout function
  const logoutUser = () => {
    setToken("");                    // Remove token from context
    localStorage.removeItem("token"); // Remove token from localStorage
  };

  return (
    <div className="navbar">

      {/* Logo */}
      <Link to="/" className="navbar-logo" onClick={() => setMenu("home")}>
        <img src={assets.logo} alt="Logo" />
        <span>Mugdha Foodie</span>
      </Link>

      {/* Menu Items */}
      <ul className="navbar-menu">
        <Link
          to="/"
          onClick={() => setMenu("home")}
          className={menu === "home" ? "active" : ""}
        >
          Home
        </Link>

        <a href="#explore-menu" onClick={() => setMenu("menu")}>
          Menu
        </a>

        <a href="#food-display" onClick={() => setMenu("dishes")}>
          Dishes
        </a>

        <a href="#contact" onClick={() => setMenu("contact")}>
          Contact
        </a>
      </ul>

      {/* Right Section */}
      <div className="navbar-right">

        <button
          className="theme-toggle-btn"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>


        {/* SHOW SIGN IN ONLY IF NOT LOGGED IN */}
        {!token ? (
          <button className="login-btn" onClick={() => setShowLogin(true)}>
            Sign In
          </button>
        ) : (
          <button className="logout-btn" onClick={logoutUser}>
            Sign Out
          </button>
        )}

        {/* Cart Icon */}
        <Link to="/cart" className="navbar-cart">
          <img src={assets.orange_icon} alt="Cart" />

          {/* Cart Count Bubble */}
          {cartCount > 0 && (
            <span className="cart-count-badge">{cartCount}</span>
          )}
        </Link>

      </div>
    </div>
  );
};

export default Navbar;
