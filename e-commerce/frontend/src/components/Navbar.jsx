import { useState } from "react";
import "../styles/Navbar.css";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [state, dispatch] = useAuth(); // Get state and dispatch from context
  const { user, token } = state; // Destructure from state
  const isAuthenticated = token !== null; // Check if user is logged in

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  // Handle logout
  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    closeMenu();
  };

  return (
    <header className="navbar">
      {/* Top Info Bar */}
      <div className="top-bar">
        <p>Free Shipping on Orders Over $50 | 24/7 Customer Support</p>
      </div>

      {/* Main Navigation */}
      <div className="navbar-main">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-text">Electronics</span>
          <span className="logo-subtitle">MegaMarket</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <Link to="/allproducts" className="nav-link">
            Product List
          </Link>

          {/* Fixed authentication logic */}
          {!isAuthenticated ? (
            <>
              <Link to="/register" className="nav-link">
                Register
              </Link>
              <Link to="/login" className="nav-link">
                Login
              </Link>
            </>
          ) : (
            <>
              <span className="nav-link user-welcome">
                Hi, {user?.name || user?.email || "User"}
              </span>
              <button onClick={handleLogout} className="nav-link logout-btn">
                Logout
              </button>
            </>
          )}

          <Link to="/videogames" className="nav-link">
            Video Games
          </Link>
          <Link to="/accessories" className="nav-link">
            Accessories
          </Link>
          <Link to="/computer&laptop" className="nav-link">
            Computers & Laptops
          </Link>
          <Link to="/headphones" className="nav-link">
            Headphones
          </Link>
          <Link to="/watches" className="nav-link">
            Watches
          </Link>
          <Link to="/newarrivals" className="nav-link new-badge">
            New
          </Link>
          <Link to="/onsale" className="nav-link sale-badge">
            Sale
          </Link>

          {/* Only show admin links to logged in users */}
          {isAuthenticated && (
            <>
              <Link to="/addproduct" className="nav-link">
                Add Product
              </Link>
              <Link to="/admin" className="nav-link">
                Admin
              </Link>
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <div className="menu-btn" onClick={toggleMenu}>
          <div className={`hamburger ${menuOpen ? "open" : ""}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${menuOpen ? "open" : ""}`}>
        <div className="mobile-nav-content">
          <Link to="/" className="mobile-nav-link" onClick={closeMenu}>
            Home
          </Link>
          <Link
            to="/accessories"
            className="mobile-nav-link"
            onClick={closeMenu}
          >
            Accessories
          </Link>
          <Link
            to="/computer&laptop"
            className="mobile-nav-link"
            onClick={closeMenu}
          >
            Computers & Laptops
          </Link>
          <Link
            to="/headphones"
            className="mobile-nav-link"
            onClick={closeMenu}
          >
            Headphones
          </Link>
          <Link to="/watches" className="mobile-nav-link" onClick={closeMenu}>
            Watches
          </Link>
          <Link
            to="/newarrivals"
            className="mobile-nav-link new-badge"
            onClick={closeMenu}
          >
            New Arrivals
          </Link>
          <Link
            to="/onsale"
            className="mobile-nav-link sale-badge"
            onClick={closeMenu}
          >
            On Sale
          </Link>

          <div className="mobile-nav-divider"></div>

          {/* Mobile Authentication Links */}
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="mobile-nav-link" onClick={closeMenu}>
                Login
              </Link>
              <Link to="/register" className="mobile-nav-link" onClick={closeMenu}>
                Register
              </Link>
            </>
          ) : (
            <>
              <div className="mobile-user-info">
                Welcome, {user?.name || user?.email || "User"}
              </div>
              <Link to="/addproduct" className="mobile-nav-link" onClick={closeMenu}>
                Add Product
              </Link>
              <Link to="/admin" className="mobile-nav-link" onClick={closeMenu}>
                Admin
              </Link>
              <button onClick={handleLogout} className="mobile-nav-link logout-btn">
                Logout
              </button>
            </>
          )}

          <div className="mobile-nav-divider"></div>

          <Link to="/aboutus" className="mobile-nav-link" onClick={closeMenu}>
            About Us
          </Link>
          <Link to="/contactus" className="mobile-nav-link" onClick={closeMenu}>
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;