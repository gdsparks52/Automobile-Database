import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Profile.css";
import { useAuth } from "../context/Auth";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
  // Clear context
  setUser(null);

  // Clear persisted storage
  localStorage.removeItem("userRole");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userId"); // if you stored ID too

  // Redirect
  navigate("/login");
};


  return (
    <div className="profile">
      <Header />
      <main className="profile-main">
        <div className="profile-box">
          <h2 className="profile-title">User Profile</h2>
          {user ? (
            <div className="profile-info">
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Role:</strong> {user.role}</p>
            </div>
          ) : (
            <p>No user logged in.</p>
          )}

          {/* Logout button */}
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
