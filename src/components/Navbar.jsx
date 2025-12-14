import React from "react";
import { NavLink } from "react-router-dom";
import "../App.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
      
      {/* Logo */}
      <NavLink className="navbar-brand fw-bold fs-4 text-primary" to="/">
        SweetMart
      </NavLink>

      {/* Mobile Toggle */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Navigation */}
      <div
        className="collapse navbar-collapse justify-content-end"
        id="navbarNav"
      >
        <ul className="navbar-nav align-items-center gap-3">

          <li className="nav-item">
            <NavLink className="nav-link nav-hover" to="/">
              Home
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link nav-hover" to="/about">
              About
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link nav-hover" to="/services">
              Services
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link nav-hover" to="/contact">
              Contact
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/auth" className="btn btn-primary signup-btn">
              Sign Up
            </NavLink>
          </li>
          

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
