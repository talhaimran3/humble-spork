//e-commerce/frontend/src/pages/AdminPage/Sidebar.jsx
import { NavLink } from "react-router-dom";
import "../../styles/AdminPage/Sidebar.css";

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <h2>ShopAdmin</h2>
          <button 
            className="close-sidebar" 
            onClick={onClose}
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
            onClick={onClose}
          >
            <span className="icon">📊</span>
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/products"
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
            onClick={onClose}
          >
            <span className="icon">📦</span>
            Products
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
            onClick={onClose}
          >
            <span className="icon">🛍️</span>
            Orders
          </NavLink>

          <NavLink
            to="/admin/users"
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
            onClick={onClose}
          >
            <span className="icon">👥</span>
            Users
          </NavLink>

          <NavLink
            to="/admin/settings"
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
            onClick={onClose}
          >
            <span className="icon">⚙️</span>
            Settings
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn">
            <span className="icon">🚪</span>
            Logout
          </button>
        </div>
      </aside>
      
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="sidebar-overlay open" 
          onClick={onClose}
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
        />
      )}
    </>
  );
};

export default Sidebar;