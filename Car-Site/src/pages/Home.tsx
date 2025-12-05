// src/pages/Home.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/Auth";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Home.css";

const Home: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  console.log("Current user:", user);

  return (
    <div className="home">
      <Header />

      <main className="home-main">
        <div className="button-group">
          {/* CUSTOMER */}
          {user?.role === "CUSTOMER" && (
            <>
              <button onClick={() => navigate("/search")}>Search Cars</button>
              <button onClick={() => navigate("/cars")}>View Cars</button>
              <button onClick={() => navigate("/brands")}>Brands</button>
              <button onClick={() => navigate("/profile")}>Profile</button>

            </>
          )}

          {/* DEALER */}
          {user?.role === "DEALER" && (
            <>
              <button onClick={() => navigate("/add")}>Add Car</button>
              <button onClick={() => navigate("/delete")}>Delete Car</button>
              <button onClick={() => navigate("/search")}>Search Cars</button>
              <button onClick={() => navigate("/cars")}>View Cars</button>
              <button onClick={() => navigate("/brands")}>Brands</button>
              <button onClick={() => navigate("/customers")}>Customer Info</button>
              <button onClick={() => navigate("/profile")}>Profile</button>

            </>
          )}

          {/* SUPPLIER */}
          {user?.role === "SUPPLIER" && (
            <>
              <button onClick={() => navigate("/add")}>Add Car</button>
              <button onClick={() => navigate("/delete")}>Delete Car</button>
              <button onClick={() => navigate("/search")}>Search Cars</button>
              <button onClick={() => navigate("/cars")}>View Cars</button>
              <button onClick={() => navigate("/brands")}>Brands</button>
              <button onClick={() => navigate("/employees")}>Dealer Info</button>
              <button onClick={() => navigate("/profile")}>Profile</button>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
