import React from "react";
import "../App.css";

export default function About() {
  return (
    <>
      {/* Page Header */}
      <section className="about-header d-flex align-items-center">
        <div className="container text-center">
          <h1>About Sweet Management System</h1>
          <p>
            A modern digital solution designed to simplify and automate sweet
            shop operations.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="about-content py-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-6">
              <h2>Who We Are</h2>
              <p>
                The Sweet Management System is a comprehensive software platform
                built to help sweet shops manage their daily operations
                efficiently. From tracking inventory to managing customer
                orders, our system ensures accuracy, speed, and reliability.
              </p>
              <p>
                Designed with scalability and security in mind, the platform
                supports both small sweet shops and growing businesses looking
                to digitize their workflow.
              </p>
            </div>

            <div className="col-md-6">
              <h2>Our Mission</h2>
              <p>
                Our mission is to empower sweet shop owners with a smart,
                user-friendly system that reduces manual work, minimizes errors,
                and improves overall business efficiency.
              </p>
              <p>
                By leveraging modern web technologies, we aim to provide a
                reliable and secure management solution that adapts to evolving
                business needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <div className="container">
          <h2 className="text-center mb-4">Why Choose Us</h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="value-card">
                <h5>Efficiency</h5>
                <p>
                  Streamlined processes that save time and reduce operational
                  complexity.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="value-card">
                <h5>Security</h5>
                <p>
                  Secure authentication and data handling to protect your
                  business information.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="value-card">
                <h5>Scalability</h5>
                <p>
                  A flexible system that grows with your business needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
