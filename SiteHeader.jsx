
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <Link to="/home" className="logo" onClick={closeMenu}>
        ✈ TravelNest
      </Link>

      <button
        className="menu-btn"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <nav id="nav" className={menuOpen ? "open" : ""}>
        <Link
          to="/home"
          className={location.pathname === "/home" ? "active" : ""}
          onClick={closeMenu}
        >
          Home
        </Link>

        <Link
          to="/destinations"
          className={location.pathname === "/destinations" ? "active" : ""}
          onClick={closeMenu}
        >
          Destinations
        </Link>

        <Link
          to="/packages"
          className={location.pathname === "/packages" ? "active" : ""}
          onClick={closeMenu}
        >
          Packages
        </Link>

        <Link
          to="/about"
          className={location.pathname === "/about" ? "active" : ""}
          onClick={closeMenu}
        >
          About
        </Link>

        <Link
          to="/contact"
          className={location.pathname === "/contact" ? "active" : ""}
          onClick={closeMenu}
        >
          Contact
        </Link>

        <Link
          to="/booking"
          className="nav-book"
          onClick={closeMenu}
        >
          Book Now
        </Link>

        <Link
          to="/profile"
          className="profile-link"
          title="My Profile"
          aria-label="My Profile"
          onClick={closeMenu}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" />
          </svg>
        </Link>
      </nav>
    </header>
  );
}
