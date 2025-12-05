// CustomersProtected.tsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/Auth";
import Customers from "../pages/Customers";

const CustomersProtected = () => {
  const { user } = useAuth();
  if (user?.role !== "DEALER") {
    return <Navigate to="/home" replace />;
  }
  return <Customers />;
};

export default CustomersProtected;
