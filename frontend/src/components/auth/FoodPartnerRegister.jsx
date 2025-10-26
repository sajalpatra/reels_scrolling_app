import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/theme.css";
import "../../styles/auth.css";
import axios from "axios";

const FoodPartnerRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    businessName: "",
    ownerFirstName: "",
    ownerLastName: "",
    contactName: "",
    email: "",
    phone: "",
    address: "",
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

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/food-partner/register",
        {
          name: formData.businessName,
          contactName: `${formData.ownerFirstName} ${formData.ownerLastName}`,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          password: formData.password,
        }
      );

      console.log("Registration successful:", response.data);
      alert("Food Partner registration successful!");
      navigate("/food-partner/login");
    } catch (err) {
      console.error("Registration error:", err);
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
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
          <h1 className="auth-title">Partner With Us</h1>
          <p className="auth-subtitle">
            Register your restaurant or food business
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="businessName">
              Business Name
            </label>
            <input
              type="text"
              id="businessName"
              className="form-input"
              placeholder="Your Restaurant Name"
              value={formData.businessName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="ownerFirstName">
                Owner First Name
              </label>
              <input
                type="text"
                id="ownerFirstName"
                className="form-input"
                placeholder="John"
                value={formData.ownerFirstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="ownerLastName">
                Owner Last Name
              </label>
              <input
                type="text"
                id="ownerLastName"
                className="form-input"
                placeholder="Doe"
                value={formData.ownerLastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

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
            <label className="form-label" htmlFor="phone">
              Business Phone
            </label>
            <input
              type="tel"
              id="phone"
              className="form-input"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="address">
              Business Address
            </label>
            <textarea
              id="address"
              className="form-textarea"
              placeholder="Enter your complete business address"
              value={formData.address}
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

          <div className="form-group">
            <label className="form-label" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              className="form-input"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              id="terms"
              className="checkbox-input"
              required
            />
            <label className="checkbox-label" htmlFor="terms">
              I agree to the Terms and Partner Agreement
            </label>
          </div>

          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? "Registering..." : "Register as Partner"}
          </button>
        </form>

        <div className="auth-footer">
          Already registered?{" "}
          <Link to="/food-partner/login" className="auth-link">
            Partner Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerRegister;
