
import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";

export default function About() {
  useEffect(() => {
    document.title = "TravelNest | About";
  }, []);

  return (
    <>
      <SiteHeader />

      {/* PAGE HEADING */}
      <section className="page-hero">
        <p className="eyebrow">ABOUT TRAVELNEST</p>

        <h1>Travel should feel simple.</h1>

        <p>
          A student-built responsive travel platform for
          discovering destinations and packages.
        </p>
      </section>

      {/* ABOUT CONTENT */}
      <section className="section wrap about-grid">
        <img
          className="about-img"
          src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1000&q=80"
          alt="Travel planning"
        />

        <div>
          <p className="eyebrow">OUR PROJECT</p>

          <h2>Explore more. Worry less.</h2>

          <p>
            TravelNest is a frontend web development project
            created with HTML, CSS and JavaScript.
          </p>

          <p>
            Users can browse destinations, filter packages,
            save favorites and submit a travel booking request.
          </p>

          <Link className="btn" to="/destinations">
            Start Exploring
          </Link>
        </div>
      </section>

      {/* WHY US SECTION */}
      <section className="section alt">
        <div className="wrap">

          <div className="section-head">
            <div>
              <p className="eyebrow">WHY US</p>

              <h2>Designed around travelers</h2>
            </div>
          </div>

          <div className="feature-grid">

            <div className="feature">
              <span>🌍</span>
              <h3>Curated Places</h3>
              <p>
                Destinations for different travel styles.
              </p>
            </div>

            <div className="feature">
              <span>💻</span>
              <h3>Easy Planning</h3>
              <p>
                Search, filter and book through a clean interface.
              </p>
            </div>

            <div className="feature">
              <span>❤️</span>
              <h3>Save Favorites</h3>
              <p>
                Wishlist destinations using browser storage.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="wrap footer-grid">

          <div>
            <Link to="/home" className="logo">
              ✈ TravelNest
            </Link>
          </div>

          <div>
            <h4>Quick Links</h4>
            <Link to="/destinations">Destinations</Link>
            <Link to="/packages">Packages</Link>
          </div>

          <div>
            <h4>Contact</h4>
            <p>hello@travelnest.com</p>
          </div>

        </div>

        <div className="copyright">
          © 2026 TravelNest.
        </div>
      </footer>
    </>
  );
}
