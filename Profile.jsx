
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  collection,
  onSnapshot,
  query,
  where
} from "firebase/firestore";

import { db } from "../firebase.js";
import { useAuth } from "../context/AuthContext.jsx";
import SiteHeader from "../components/SiteHeader.jsx";

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load bookings from Firebase
  useEffect(() => {
    document.title = "TravelNest | My Dashboard";

    if (!user) {
      setLoading(false);
      return;
    }

    const bookingQuery = query(
      collection(db, "bookings"),
      where("userId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(
      bookingQuery,
      (snapshot) => {
        const bookingList = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data()
        }));

        // Newest bookings first
        bookingList.sort((a, b) => {
          const dateA = a.createdAt?.toMillis?.() || 0;
          const dateB = b.createdAt?.toMillis?.() || 0;
          return dateB - dateA;
        });

        setBookings(bookingList);
        setLoading(false);
        setError("");
      },
      (err) => {
        console.error("Dashboard error:", err);
        setError("Could not load your bookings.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const totalBookings = bookings.length;

  const pendingBookings = bookings.filter(
    (booking) => booking.status === "Pending"
  ).length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "Confirmed"
  ).length;

  async function handleLogout() {
    try {
      await logout();
      sessionStorage.removeItem("travelnest_demo_user");
      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Logout error:", err);
      setError("Logout failed. Please try again.");
    }
  }

  return (
    <>
      <SiteHeader />

      <main>
        {/* PAGE TITLE */}
        <section className="page-hero">
          <p className="eyebrow">MY ACCOUNT</p>
          <h1>My Travel Dashboard</h1>
          <p>Manage your profile and booking history.</p>
        </section>

        <section className="section wrap">

          {/* USER PROFILE */}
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

            <h2>
              {user?.displayName || "TravelNest User"}
            </h2>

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

          {/* DASHBOARD COUNTERS */}
          <div className="dashboard-stats">

            <div className="dashboard-stat-card">
              <h3>Total Bookings</h3>
              <strong>{loading || error ? "—" : totalBookings}</strong>
            </div>

            <div className="dashboard-stat-card">
              <h3>Pending Bookings</h3>
              <strong>{loading || error ? "—" : pendingBookings}</strong>
            </div>

            <div className="dashboard-stat-card">
              <h3>Confirmed Bookings</h3>
              <strong>{loading || error ? "—" : confirmedBookings}</strong>
            </div>

          </div>

          {/* BOOKING HISTORY */}
          <div className="booking-history">
            <h2>My Booking History</h2>

            {loading && <p>Loading bookings...</p>}

            {error && (
              <p className="form-status" role="alert">
                {error}
              </p>
            )}

            {!loading && !error && bookings.length === 0 && (
              <div>
                <p>You have not made any bookings yet.</p>

                <Link
                  to="/booking"
                  className="btn"
                  style={{ marginTop: "15px" }}
                >
                  Book Your First Trip
                </Link>
              </div>
            )}

            {!loading && !error && bookings.length > 0 && (
              <div className="dashboard-table-wrap">
                <table className="dashboard-table">
                  <thead>
                    <tr>
                      <th>Destination</th>
                      <th>Travel Date</th>
                      <th>Travelers</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking.id}>
                        <td>{booking.destination}</td>
                        <td>{booking.travelDate}</td>
                        <td>{booking.travelers}</td>
                        <td>
                          <span className="booking-status">
                            {booking.status || "Pending"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </section>
      </main>
    </>
  );
}
