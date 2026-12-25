
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

const API_URL = "https://freelance.certedtechnologies.com/api/auth";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/forgot-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
          }),
        }
      );

      const responseText = await response.text();

      // Convert JSON response into a JavaScript object
      let result = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = { message: responseText };
      }

      if (!response.ok) {
        throw new Error(
          result.message ||
          "Unable to process your request. Please try again."
        );
      }

      setMessage(
        result.message ||
        "If an account exists with this email, a password reset link will be sent."
      );

      setEmail("");

    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">
      <div className="forgot-card">

        <div className="forgot-logo">
          <img src="/Workdo.jpg" alt="WorkDo Logo" />
        </div>

        <div className="forgot-icon">🔐</div>

        <h2>Forgot Password?</h2>

        <p className="forgot-description">
          Don't worry! Enter your registered email address
          and we'll send you a password reset link.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="forgot-email">
            Email Address
          </label>

          <input
            id="forgot-email"
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {error && (
            <div className="forgot-error">
              {error}
            </div>
          )}

          {message && (
            <div className="forgot-success">
              {message}
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <Link to="/login" className="forgot-back">
          ← Back to Login
        </Link>

      </div>
    </div>
  );
}
