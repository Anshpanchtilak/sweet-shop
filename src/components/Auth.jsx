import React, { useState } from "react";
import "../App.css";

export default function Auth() {
  const [mode, setMode] = useState("login"); // login | signup | forgot

  return (
    <section className="auth-section d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="auth-card">

              {/* Title */}
              <h3 className="text-center mb-3">
                {mode === "login" && "Login"}
                {mode === "signup" && "Create Account"}
                {mode === "forgot" && "Forgot Password"}
              </h3>

              {/* LOGIN */}
              {mode === "login" && (
                <form>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter email"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Enter password"
                    />
                  </div>

                  <button className="btn btn-dark w-100 mb-3">
                    Login
                  </button>

                  <p className="text-center auth-link">
                    <span onClick={() => setMode("forgot")}>
                      Forgot Password?
                    </span>
                  </p>

                  <p className="text-center auth-link">
                    Don’t have an account?{" "}
                    <span onClick={() => setMode("signup")}>Sign Up</span>
                  </p>
                </form>
              )}

              {/* SIGNUP */}
              {mode === "signup" && (
                <form>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter full name"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter email"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Create password"
                    />
                  </div>

                  <button className="btn btn-dark w-100 mb-3">
                    Sign Up
                  </button>

                  <p className="text-center auth-link">
                    Already have an account?{" "}
                    <span onClick={() => setMode("login")}>Login</span>
                  </p>
                </form>
              )}

              {/* FORGOT PASSWORD */}
              {mode === "forgot" && (
                <form>
                  <div className="mb-3">
                    <label className="form-label">Registered Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                    />
                  </div>

                  <button className="btn btn-dark w-100 mb-3">
                    Send Reset Link
                  </button>

                  <p className="text-center auth-link">
                    Remembered password?{" "}
                    <span onClick={() => setMode("login")}>Login</span>
                  </p>
                </form>
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
