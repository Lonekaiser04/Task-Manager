import React from 'react';
import './Navbar.css';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>TaskManager Pro</h2>
      </div>
      
      <div className="navbar-user">
        <div className="user-info">
          <span className="user-name">{user?.name}</span>
          {user?.role === 'admin' && (
            <span className="admin-badge">Admin</span>
          )}
        </div>
        <button onClick={onLogout} className="btn btn-logout">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;