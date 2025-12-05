import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Header.css";

const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const showHomeButton = location.pathname !== "/home" && location.pathname !== "/signup" && location.pathname !== "/login";
  

  return (
    <header className="header-bar">
      <h1 className="header-title">Car Dealership</h1>
      {showHomeButton && (
        <button
          className="home-button"
          onClick={() => navigate("/home")}
          aria-label="Go to Home"
        >
          🏠
        </button>
      )}
    </header>
  );
};

export default Header;
