import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";
import "../components/NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="logo-section">
        <div className="logo">
          <img src={logo} alt="Mobile Store Logo" />
            <h1>Mobile Store</h1>
        </div>
      </div>

      <div className="nav-container">
        <Link to="/Home">Home</Link>
        <Link to="/Apple">Apple</Link>
        <Link to="/Sumsung">Sumsung</Link>
        <Link to="/Xiaomi">Xiaomi</Link>
         <Link to="/Cart">Cart</Link>
      </div>
    </nav>
  );
};

export default NavBar;