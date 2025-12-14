import React from "react";
import "../App.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        {/* Top Section */}
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <h4>SweetShop</h4>
            <p>
              Managing sweets, orders, and customers with sweetness & simplicity.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <a href="#"><i className="bi bi-house"></i> Home</a>
            <span>|</span>
            <a href="#"><i className="bi bi-info-circle"></i> About</a>
            <span>|</span>
            <a href="#"><i className="bi bi-gear"></i> Services</a>
            <span>|</span>
            <a href="#"><i className="bi bi-envelope"></i> Contact</a>
          </div>

          {/* Social Media */}
          <div className="footer-social">
            <a href="#"><i className="bi bi-facebook"></i></a>
            <a href="#"><i className="bi bi-instagram"></i></a>
            <a href="#"><i className="bi bi-twitter-x"></i></a>
            <a href="#"><i className="bi bi-linkedin"></i></a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          © {new Date().getFullYear()} SweetMart. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
