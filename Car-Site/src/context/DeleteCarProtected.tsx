// DeleteCarProtected.tsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/Auth";
import DeleteCar from "../pages/DeleteCar";

const DeleteCarProtected = () => {
  const { user } = useAuth();
  if (user?.role !== "DEALER" && user?.role !== "SUPPLIER") {
    return <Navigate to="/home" replace />;
  }
  return <DeleteCar />;
};

export default DeleteCarProtected;
