
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import "./signup.css";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (!agreeTerms) {
      setMessage("Please accept the Terms & Conditions.");
      return;
    }

    // Connect your FastAPI registration endpoint here.
    setMessage("Please connect your backend registration API.");
  }

  return (
    <main className="signup-page">
      <div className="signup-background" />

      {/* Urdu Brand Logo */}
      <Link href="/" className="signup-brand" lang="ur" dir="rtl">
        آشیانہ<span>.</span>
      </Link>

      {/* Back to Home */}
      <Link href="/" className="signup-top-home">
      
        Back to Home
      </Link>

      <section className="signup-layout">
        <div className="signup-card">

          {/* Heading */}
          <div className="signup-card-heading">
            <span className="signup-card-label">
              JOIN AASHIANA
            </span>

            <h2>Create Account</h2>

            <p>
              Create your account and begin your property journey.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Full Name */}
            <div className="signup-field">
              <label htmlFor="signup-name">Full Name</label>

              <div className="signup-input-wrap">
                <span className="signup-input-icon">♙</span>

                <input
                  id="signup-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="signup-field">
              <label htmlFor="signup-email">Email Address</label>

              <div className="signup-input-wrap">
                <span className="signup-input-icon">✉</span>

                <input
                  id="signup-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div className="signup-field">
              <label htmlFor="signup-phone">Phone Number</label>

              <div className="signup-input-wrap">
                <span className="signup-input-icon">☎</span>

                <input
                  id="signup-phone"
                  type="tel"
                  placeholder="e.g. 03XXXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="signup-field">
              <label htmlFor="signup-password">Password</label>

              <div className="signup-input-wrap">
                <span className="signup-input-icon">⌑</span>

                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="signup-field">
              <label htmlFor="signup-confirm-password">
                Confirm Password
              </label>

              <div className="signup-input-wrap">
                <span className="signup-input-icon">⌑</span>

                <input
                  id="signup-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Terms */}
            <label className="signup-terms">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />

              <span>
                I agree to the <Link href="/terms">Terms & Conditions</Link>
                {" "}and <Link href="/privacy">Privacy Policy</Link>.
              </span>
            </label>

            {/* Message */}
            {message && (
              <p className="signup-message" role="status">
                {message}
              </p>
            )}

            {/* Create Account Button */}
            <button type="submit" className="signup-submit">
              Create Account
            </button>

          </form>

          {/* Login Link */}
          <div className="signup-divider">
            <span>ALREADY A MEMBER?</span>
          </div>

          <p className="signup-login-text">
            Already have an account?{" "}
            <Link href="/login">Sign In</Link>
          </p>

        </div>
      </section>

      {/* Footer */}
      <footer className="signup-footer">
        © {new Date().getFullYear()} Aashiana. All rights reserved.
      </footer>
    </main>
  );
}
