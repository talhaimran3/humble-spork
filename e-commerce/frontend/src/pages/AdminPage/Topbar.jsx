// e-commerce/frontend/src/pages/AdminPage/Topbar.jsx
// Updated: Added state for dropdown if needed, but kept simple as per original.
import { useState } from "react";
import "../../styles/AdminPage/Topbar.css";

const TopBar = ({ onMenuToggle, isSidebarOpen }) => {
  return (
    <header className="admin-topbar">
      <div className="topbar-left">
        <button 
          className="menu-toggle" 
          onClick={onMenuToggle}
          aria-label="Toggle menu"
        >
          <div className={`hamburger ${isSidebarOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </button>
      </div>

      <div className="topbar-right">
        <button className="notification-btn" aria-label="Notifications">
          <span role="img" aria-hidden="true">🔔</span>
          <span className="notification-badge">3</span>
        </button>

        <div className="user-menu">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin"
            alt="Admin"
            className="user-avatar"
          />
          <span className="user-name">Admin</span>
          <span className="dropdown-arrow">▼</span>
        </div>
      </div>
    </header>
  );
};

export default TopBar;