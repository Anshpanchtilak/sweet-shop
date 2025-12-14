import React from "react";
import "../App.css";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section d-flex align-items-center">
        <div className="container text-center text-white hero-overlay">
          <h1 className="hero-title">
            Sweet Management System
          </h1>

          <p className="hero-subtitle">
            Manage inventory, orders, and customers with a smart digital solution
          </p>

          <div className="hero-buttons mt-4">
            <button className="btn btn-light me-3">
              Get Started
            </button>
            <button className="btn btn-outline-light">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
