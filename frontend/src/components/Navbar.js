import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          🍳 Kitchen Appliances
        </Link>

        <button className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <div className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link">Products</Link>

          {user ? (
            <>
              <Link to="/my-orders" className="nav-link">My Orders</Link>
              <Link to="/cart" className="nav-link cart-link">
                🛒 Cart {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}
              </Link>
              {user.isAdmin && (
                <a href="http://localhost:3001" target="_blank" rel="noopener noreferrer" className="nav-link admin-link">Admin Panel</a>
              )}
              <div className="user-menu">
                <span className="user-name">{user.name}</span>
                <div className="user-dropdown">
                  <Link to="/profile" className="dropdown-item">Profile</Link>
                  <button onClick={handleLogout} className="dropdown-item">Logout</button>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link to="/cart" className="nav-link cart-link">
                🛒 Cart {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}
              </Link>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
