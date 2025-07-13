import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaUtensils, FaShoppingCart, FaSignInAlt, FaUserPlus, FaClipboardList } from 'react-icons/fa';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="../images/thindi bell.jpg" alt="Thindi Bell Logo" />
        <span>Thindi Bell</span>
      </div>

      <div className="navbar-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
          <FaHome /> Home
        </Link>
        <Link to="/restaurants" className={location.pathname === '/restaurants' ? 'active' : ''}>
          <FaUtensils /> Restaurants
        </Link>
        <Link to="/cart" className={location.pathname === '/cart' ? 'active' : ''}>
          <FaShoppingCart /> Cart
        </Link>
        <Link to="/orders" className={location.pathname === '/orders' ? 'active' : ''}>
          <FaClipboardList /> Orders
        </Link>
        <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>
          <FaSignInAlt /> Login
        </Link>
        <Link to="/signup" className={location.pathname === '/signup' ? 'active' : ''}>
          <FaUserPlus /> Signup
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
