import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import ViewCars from "./pages/ViewCars";
import SearchCars from "./pages/SearchCars";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";
import AddCarProtected from "./context/AddCarProtected";
import { AuthProvider } from "./context/Auth";
import DeleteCarProtected from "./context/DeleteCarProtected";
import CustomersProtected from "./context/CustomersProtected";
import EmployeesProtected from "./context/EmployeesProtected";
import SearchResults from "./pages/SearchResults";
import Brands from "./pages/Brands";
import ProtectedRoute from "./context/ProtectedRoute";

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />

            {/* Protected routes */}
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route
              path="/cars"
              element={
                <ProtectedRoute>
                  <ViewCars />
                </ProtectedRoute>
              }
            />
            <Route
              path="/search"
              element={
                <ProtectedRoute>
                  <SearchCars />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route path="/add" element={<AddCarProtected />} />
            <Route path="/delete" element={<DeleteCarProtected />} />
            <Route path="/customers" element={<CustomersProtected />} />
            <Route path="/employees" element={<EmployeesProtected />} />
            <Route
              path="/results"
              element={
                <ProtectedRoute>
                  <SearchResults />
                </ProtectedRoute>
              }
            />
            <Route
              path="/brands"
              element={
                <ProtectedRoute>
                  <Brands />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
