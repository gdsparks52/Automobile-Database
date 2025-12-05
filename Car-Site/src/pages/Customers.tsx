// src/pages/Customers.tsx
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Customers.css"; // contains your .viewcustomers styles

interface Customer {
  id: string;
  email: string;
}

const Customers: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
  const fetchCustomers = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/customers");
      const data = await response.json();
      console.log("Fetched customers:", data); // ✅ Debug
      setCustomers(data);
    } catch (err) {
      console.error("Failed to fetch customers:", err);
      setError("Could not load customers");
    }
  };
  fetchCustomers();
}, []);


  return (
    <div className="viewcustomers">
      <Header />

      <main className="viewcustomers-main">
        <div className="viewcustomers-box">
          <h2 className="viewcustomers-title">Customer List</h2>
          {error && <div className="error-text">{error}</div>}
          <ul className="viewcustomers-list">
            {customers.map((cust) => (
              <li key={cust.id}>
                <strong>User ID:</strong> {cust.id}{" "}
                <strong>Email:</strong> {cust.email}
              </li>
            ))}
          </ul>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Customers;
