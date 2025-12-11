// src/components/Footer.jsx
import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* About Us */}
        <div className="footer-column">
          <h3 className="footer-title">About Us</h3>
          <p className="footer-text">
            Welcome to <strong>Electronics Mega Market</strong>, your one-stop
            destination for the latest electronics at unbeatable prices. From
            smartphones to home appliances, we offer top brands and service to
            meet all your tech needs.
          </p>
        </div>

        {/* Service Links */}
        <div className="footer-column">
          <h3 className="footer-title">Service</h3>
          <ul className="footer-links">
            <li><a href="/faqs">FAQs</a></li>
            <li><a href="/shipping">Shipping & Delivery</a></li>
            <li><a href="/returns">Return & Exchange Policy</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/blog">Blog</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li><a href="/track-order">Track Your Order</a></li>
            <li><a href="/accessories">Accessories</a></li>
            <li><a href="/popular">Most Popular</a></li>
            <li><a href="/headphones">Headphones</a></li>
            <li><a href="/new-arrivals">New Arrivals</a></li>
          </ul>
        </div>

        {/* Stay Connected */}
        <div className="footer-column">
          <h3 className="footer-title">Stay Connected</h3>
          <div className="footer-contact">
            <p>
              <strong>Address:</strong><br />
              45 High Street, London, UK, SW1A 1AA
            </p>
            <p>
              <strong>Email:</strong><br />
              <a href="mailto:ElectroM@store.com">ElectroM@store.com</a>
            </p>
            <p>
              <strong>Contact:</strong><br />
              <a href="tel:18004842543">1800-484-2543</a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Electronics Mega Market. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;