import React from "react";
import "../App.css";

export default function Contact() {
  return (
    <>
      {/* Header */}
      <section className="contact-header d-flex align-items-center">
        <div className="container text-center">
          <h1>Contact Us</h1>
          <p>
            Have questions or need support? We’re here to help you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-section py-5">
        <div className="container">
          <div className="row g-4">
            
            {/* Contact Info */}
            <div className="col-md-5">
              <div className="contact-info">
                <h4>Get in Touch</h4>
                <p>
                  Feel free to reach out for inquiries, feedback, or technical
                  support related to the Sweet Management System.
                </p>

                <ul>
                  <li>
                    <strong>Email:</strong>
                    <span> anshpanchtilak441@gmail.com</span>
                  </li>
                  <li>
                    <strong>Support Hours:</strong>
                    <span> Mon – Fri, 9:00 AM – 6:00 PM</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-md-7">
              <div className="contact-form">
                <h4>Send a Message</h4>
                <form>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Message</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Write your message"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-dark">
                    Send Message
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
