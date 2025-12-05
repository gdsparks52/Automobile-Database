import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./SignUp.css";
import { signup } from "../api";

const SignUp: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("CUSTOMER"); // default selection

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await signup(email, password, role);
      if (result.error) {
        alert(`Signup failed: ${result.error}`);
      } else {
        alert("Signup successful!");
        window.location.href = "/login";
      }
    } catch (err) {
      console.error("Signup error:", err);
      alert("Unexpected error during signup");
    }
  };

  return (
    <div className="signup-page">
      <Header />
      <main className="signup-container">
        <div className="signup-box">
          <h2>Sign Up</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <select value={role} onChange={(e) => setRole(e.target.value)} required>
              <option value="CUSTOMER">Customer</option>
              <option value="DEALER">Dealer Employee</option>
              <option value="SUPPLIER">Vehicle Supplier</option>
            </select>
            <button type="submit">Create Account</button>
          </form>
          <div className="login-text">
            Already have an account? <a href="/login">Login</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SignUp;
