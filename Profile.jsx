
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  async function handleLogout() {
    try {
      await logout();
      sessionStorage.removeItem("travelnest_demo_user");
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Unable to log out. Please try again.");
    }
  }

  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">MY ACCOUNT</p>
        <h1>My Profile</h1>
        <p>Manage your TravelNest account.</p>
      </section>

      <section className="section wrap">
        <div className="profile-card">
          <div className="profile-avatar">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
          </div>

          <h2>{user?.displayName || "TravelNest User"}</h2>

          <p className="profile-label">Email Address</p>
          <p>{user?.email}</p>

          <div className="profile-actions">
            <button
              className="btn"
              type="button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
