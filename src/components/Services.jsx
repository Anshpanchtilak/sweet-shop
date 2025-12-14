import React from "react";
import "../App.css";

export default function Services() {
  return (
    <>
      {/* Header */}
      <section className="services-header d-flex align-items-center">
        <div className="container text-center">
          <h1>Our Services</h1>
          <p>
            Smart, reliable solutions to manage your sweet shop efficiently
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section py-5">
        <div className="container">
          <div className="row g-4">

            <div className="col-md-4">
              <div className="service-card">
                <h5>Inventory Management</h5>
                <p>
                  Track sweet stock levels in real time, manage categories, and
                  reduce wastage with automated inventory updates.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card">
                <h5>Order Processing</h5>
                <p>
                  Manage customer orders efficiently with clear order status,
                  billing, and order history tracking.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card">
                <h5>User & Role Management</h5>
                <p>
                  Secure authentication with role-based access for admins and
                  staff members.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card">
                <h5>Sales & Reports</h5>
                <p>
                  Generate detailed sales reports to analyze performance and
                  make informed business decisions.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card">
                <h5>Customer Management</h5>
                <p>
                  Store customer details, track order history, and improve
                  customer relationships.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card">
                <h5>Secure Data Handling</h5>
                <p>
                  Protect business data with secure authentication and reliable
                  database management.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta text-center">
        <div className="container">
          <h2>Upgrade Your Sweet Shop Operations</h2>
          <p>
            Simplify management, increase efficiency, and grow your business
            digitally.
          </p>
          <button className="btn btn-light mt-3">
            Get Started
          </button>
        </div>
      </section>
    </>
  );
}
