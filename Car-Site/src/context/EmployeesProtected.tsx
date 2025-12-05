// EmployeesProtected.tsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/Auth";
import Employees from "../pages/Employees";

const EmployeesProtected = () => {
  const { user } = useAuth();
  if (user?.role !== "SUPPLIER") {
    return <Navigate to="/home" replace />;
  }
  return <Employees />;
};

export default EmployeesProtected;
