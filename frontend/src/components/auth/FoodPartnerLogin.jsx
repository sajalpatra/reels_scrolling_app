import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/theme.css";
import "../../styles/auth.css";
import axios from "axios";

const FoodPartnerLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/food-partner/login",
        {
          email: formData.email,
          password: formData.password,
        }
      );

      console.log("Login successful:", response.data);
      alert("Food Partner login successful!");
      // Navigate to food partner dashboard
      navigate("/food-partner/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">🍽️</div>
          <h1 className="auth-title">Partner Portal</h1>
          <p className="auth-subtitle">Sign in to manage your business</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Business Email
            </label>
            <input
              type="email"
              id="email"
              className="form-input"
              placeholder="contact@restaurant.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="form-input"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="checkbox-group">
            <input type="checkbox" id="remember" className="checkbox-input" />
            <label className="checkbox-label" htmlFor="remember">
              Remember me
            </label>
          </div>

          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="divider">OR</div>

        <div className="auth-footer">
          New partner?{" "}
          <Link to="/food-partner/register" className="auth-link">
            Register Your Business
          </Link>
        </div>

        <div className="auth-footer" style={{ marginTop: "0.5rem" }}>
          Are you a customer?{" "}
          <Link to="/user/login" className="auth-link">
            Customer Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;
