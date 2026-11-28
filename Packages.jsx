
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";

const packages = [
  {
    title: "Bali Explorer",
    destination: "Bali",
    category: "budget",
    label: "Budget",
    duration: "5 Days / 4 Nights",
    price: "$499",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Maldives Escape",
    destination: "Maldives",
    category: "mid",
    label: "Mid-range",
    duration: "5 Days / 4 Nights",
    price: "$699",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Japan Discovery",
    destination: "Kyoto",
    category: "premium",
    label: "Premium",
    duration: "7 Days / 6 Nights",
    price: "$1,199",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Swiss Adventure",
    destination: "Swiss Alps",
    category: "premium",
    label: "Premium",
    duration: "6 Days / 5 Nights",
    price: "$1,399",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80"
  }
];

const filters = [
  { value: "all", label: "All" },
  { value: "budget", label: "Budget" },
  { value: "mid", label: "Mid-range" },
  { value: "premium", label: "Premium" }
];

export default function Packages() {
  const [selectedFilter, setSelectedFilter] = useState("all");

  useEffect(() => {
    document.title = "TravelNest | Packages";
  }, []);

  const filteredPackages = packages.filter((item) => {
    return (
      selectedFilter === "all" ||
      item.category === selectedFilter
    );
  });

  return (
    <>
      <SiteHeader />

      {/* PAGE HEADER */}
      <section className="page-hero">
        <p className="eyebrow">TRAVEL PACKAGES</p>

        <h1>Choose a trip made for you</h1>

        <p>
          Find a package that fits your budget and travel style.
        </p>
      </section>

      {/* PACKAGES SECTION */}
      <section className="section wrap">

        <div className="filter-buttons" id="packageFilters">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={
                selectedFilter === filter.value
                  ? "filter active"
                  : "filter"
              }
              onClick={() => setSelectedFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div
          className="package-grid"
          id="packageGrid"
          style={{ marginTop: "28px" }}
        >
          {filteredPackages.map((item) => (
            <article
              key={item.title}
              className="package-card package-item"
              data-price={item.category}
            >
              <img
                src={item.image}
                alt={item.destination}
              />

              <div className="package-body">
                <span className="tag">{item.label}</span>

                <h3>{item.title}</h3>

                <p>{item.duration}</p>

                <strong>
                  {item.price} <small>/ person</small>
                </strong>

                <Link
                  className="btn small book-package"
                  to={
                    "/booking?destination=" +
                    encodeURIComponent(item.destination)
                  }
                >
                  Book now
                </Link>
              </div>
            </article>
          ))}
        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <Link className="logo" to="/home">
              ✈ TravelNest
            </Link>
          </div>

          <div>
            <h4>Quick Links</h4>
            <Link to="/destinations">Destinations</Link>
            <Link to="/about">About</Link>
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
