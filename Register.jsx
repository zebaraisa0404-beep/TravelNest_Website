
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  createUserWithEmailAndPassword,
  updateProfile
} from "firebase/auth";

import {
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

import { auth, db } from "../firebase.js";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(event) {
    event.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      // Create Firebase Authentication account
      const result = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const user = result.user;

      // Save display name in Firebase Auth
      await updateProfile(user, {
        displayName: name.trim()
      });

      // Save profile in Firestore
      await setDoc(doc(db, "users", user.uid), {
        name: name.trim(),
        email: user.email,
        createdAt: serverTimestamp()
      });

      // Registration successful
      navigate("/home", { replace: true });

    } catch (error) {
      console.error(error);

      if (error.code === "auth/email-already-in-use") {
        setMessage("This email is already registered.");
      } else if (error.code === "auth/weak-password") {
        setMessage("Please choose a stronger password.");
      } else if (error.code === "permission-denied") {
        setMessage("Firestore permission denied. Check database rules.");
      } else {
        setMessage(error.message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">JOIN TRAVELNEST</p>
        <h1>Create Your Account</h1>
        <p>Start exploring your next adventure.</p>
      </section>

      <section className="section wrap contact-grid">

        <div className="contact-info">
          <h2>Welcome to TravelNest!</h2>

          <p>
            Create an account to explore destinations,
            manage bookings and view your profile.
          </p>
        </div>

        <form className="form-card" onSubmit={handleRegister}>
          <h2>Register</h2>

          <label>
            Full Name
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
            />
          </label>

          <label>
            Email
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
            />
          </label>

          <label>
            Confirm Password
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </label>

          <button
            className="btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Register"}
          </button>

          <p className="form-status" role="status">
            {message}
          </p>

          <p style={{ marginTop: "15px" }}>
            Already have an account?{" "}
            <Link
              to="/login"
              style={{ color: "#167d8d", fontWeight: "bold" }}
            >
              Log in
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
