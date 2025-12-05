import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // for navigation
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Login.css";
import { login } from "../api"; 
import { useAuth } from "../context/Auth";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const result = await login(email, password);
    if (result.error) {
      setError(result.error);
    } else {
      // Normalize role string to uppercase
      const normalizedRole = (result.role || "").toUpperCase();
      localStorage.setItem("userRole", normalizedRole);
      localStorage.setItem("userEmail", email);
      setUser({ email, role: normalizedRole });

      alert("Login successful!");
      navigate("/home");
    }
  } catch (err) {
    console.error("Login error:", err);
    setError("Unexpected error during login");

    const result = await login(email, password);
console.log("Login result:", result);

  }
};

  return (
    <div className="login-page">
      <Header />

      <main className="login-container">
        <div className="login-box">
          <h2>Login</h2>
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

            <button type="submit">Login</button>
          </form>

          {error && <div className="error-text">{error}</div>}

          <div className="signup-text">
            Don’t have an account? <a href="/signup">Sign up</a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Login;
