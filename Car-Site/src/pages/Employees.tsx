// src/pages/Employees.tsx
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Employees.css"; // contains your .viewemployees styles

interface Employee {
  id: string;
  email: string;
}

const Employees: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/employees");
        const data = await response.json();
        console.log("Fetched employees:", data); // ✅ Debug
        setEmployees(data);
      } catch (err) {
        console.error("Failed to fetch employees:", err);
        setError("Could not load employees");
      }
    };
    fetchEmployees();
  }, []);

  return (
    <div className="viewemployees">
      <Header />

      <main className="viewemployees-main">
        <div className="viewemployees-box">
          <h2 className="viewemployees-title">Dealer Employee List</h2>
          {error && <div className="error-text">{error}</div>}
          <ul className="viewemployees-list">
            {employees.map((emp) => (
              <li key={emp.id}>
                <strong>User ID:</strong> {emp.id}{" "}
                <strong>Email:</strong> {emp.email}
              </li>
            ))}
          </ul>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Employees;
