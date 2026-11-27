
"use client";

import { useState } from "react";
import Link from "next/link";
import "./login.css";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setMessage("Please enter your email and password.");
      return;
    }

    // Connect your FastAPI authentication endpoint here.
    setMessage("Please connect your backend login API to authenticate.");
  }

  return (
    <main className="login-page">
      <div className="login-background" />

      {/* Urdu Brand Logo */}
      <Link href="/" className="login-brand" lang="ur" dir="rtl">
        آشیانہ<span>.</span>
      </Link>

      {/* Back to Home - Top Right */}
      <Link href="/" className="login-top-home">
        
        Back to Home
      </Link>

      <section className="login-layout">
        <div className="login-card">

          <div className="login-card-heading">
            <span className="login-card-label">
              WELCOME TO AASHIANA
            </span>

            <h2>Sign in</h2>

            <p>Sign in to continue to your account.</p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email Address */}
            <div className="login-field">
              <label htmlFor="login-email">Email Address</label>

              <div className="login-input-wrap">
                <span className="login-input-icon">✉</span>

                <input
                  id="login-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="login-field">
              <label htmlFor="login-password">Password</label>

              <div className="login-input-wrap">
                <span className="login-input-icon">⌑</span>

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember Me and Forgot Password */}
            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <Link href="/forgot-password" className="forgot-link">
                Forgot Password?
              </Link>
            </div>

            {message && (
              <p className="login-message" role="status">
                {message}
              </p>
            )}

            {/* Sign In */}
            <button type="submit" className="login-submit">
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="login-divider">
            <span>OR CONTINUE WITH</span>
          </div>

          {/* Google and Phone Options */}
          <div className="login-social-options">
            <button
              type="button"
              className="login-social-btn"
              onClick={() =>
                setMessage("Google sign-in needs to be connected to your authentication backend.")
              }
            >
              <span className="google-icon">G</span>
              Continue with Google
            </button>

            
          </div>

          {/* Sign Up */}
          <p className="signup-text">
            Don't have an account?{" "}
            <Link href="/signup">Create Account</Link>
          </p>

        </div>
      </section>

      {/* Footer */}
      <footer className="login-footer">
        © {new Date().getFullYear()} Aashiana. All rights reserved.
      </footer>
    </main>
  );
}
