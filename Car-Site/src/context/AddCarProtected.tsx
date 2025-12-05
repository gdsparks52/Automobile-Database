// src/protected/AddCarProtected.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/Auth";
import AddCar from "../pages/AddCar";

const AddCarProtected: React.FC = () => {
  const { user } = useAuth();

  // Only DEALER or SUPPLIER can access AddCar
  if (user?.role !== "DEALER" && user?.role !== "SUPPLIER") {
    return <Navigate to="/home" replace />;
  }

  return <AddCar />;
};

export default AddCarProtected;
