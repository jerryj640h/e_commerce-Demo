import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AdminNavbar.css';

const AdminNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <nav className="admin-navbar">
      <div className="container admin-navbar-container">
        <Link to="/" className="admin-brand">
          🛠️ Admin Panel
        </Link>

        <button className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <div className={`admin-menu ${menuOpen ? 'active' : ''}`}>
          <Link 
            to="/dashboard" 
            className={`admin-link ${isActive('/dashboard') || isActive('/') ? 'active' : ''}`}
          >
            📊 Dashboard
          </Link>
          <Link 
            to="/products" 
            className={`admin-link ${isActive('/products') ? 'active' : ''}`}
          >
            📦 Products
          </Link>
          <Link 
            to="/categories" 
            className={`admin-link ${isActive('/categories') ? 'active' : ''}`}
          >
            📂 Categories
          </Link>
          <Link 
            to="/orders" 
            className={`admin-link ${isActive('/orders') ? 'active' : ''}`}
          >
            🛍️ Orders
          </Link>
          <Link 
            to="/users" 
            className={`admin-link ${isActive('/users') ? 'active' : ''}`}
          >
            👤 Users
          </Link>
          <Link 
            to="/analytics" 
            className={`admin-link ${isActive('/analytics') ? 'active' : ''}`}
          >
            📈 Analytics
          </Link>
          <Link 
            to="/seo" 
            className={`admin-link ${isActive('/seo') ? 'active' : ''}`}
          >
            🔍 SEO & Ads
          </Link>

          <div className="admin-user-menu">
            <span className="admin-user-name">{user?.name}</span>
            <div className="admin-user-dropdown">
              <a href="http://localhost:3000" target="_blank" rel="noopener noreferrer" className="dropdown-item">
                🌐 View Store
              </a>
              <button onClick={handleLogout} className="dropdown-item">
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
