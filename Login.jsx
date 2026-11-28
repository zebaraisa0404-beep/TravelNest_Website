
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "../firebase.js";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      // Real Firebase login
      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      // Remove previous demo session
      sessionStorage.removeItem("travelnest_demo_user");

      // Go to Home
      navigate("/home", { replace: true });

    } catch (error) {
      console.error("Login error:", error);

      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/wrong-password" ||
        error.code === "auth/user-not-found"
      ) {
        setMessage("Invalid email or password.");
      } else if (error.code === "auth/too-many-requests") {
        setMessage("Too many attempts. Try again later.");
      } else {
        setMessage("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">WELCOME TO TRAVELNEST</p>
        <h1>Let's Join Us</h1>
        <p>Log in to explore your next adventure.</p>
      </section>

      <section className="section wrap contact-grid">
        <div className="contact-info">
          <h2>Welcome Back!</h2>

          <p>
            Explore destinations, manage bookings and
            enjoy your TravelNest experience.
          </p>
        </div>

        <form className="form-card" onSubmit={handleLogin}>
          <h2>Log in</h2>

          <label>
            Email
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          <button
            className="btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log in"}
          </button>

          <p className="form-status" role="status">
            {message}
          </p>

          <p style={{ marginTop: "15px" }}>
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{ color: "#167d8d", fontWeight: "bold" }}
            >
              Register here
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
