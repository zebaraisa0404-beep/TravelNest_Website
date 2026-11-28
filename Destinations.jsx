

import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";

const destinations = [
  {
    name: "Maldives",
    searchName: "maldives",
    category: "beach",
    label: "Beach",
    description: "Crystal water, white beaches and peaceful island resorts.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Swiss Alps",
    searchName: "swiss alps",
    category: "mountain",
    label: "Mountain",
    description: "Snowy peaks, scenic railways and alpine views.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Kyoto",
    searchName: "kyoto japan",
    category: "culture",
    label: "Culture",
    description: "Temples, gardens and traditional Japanese culture.",
    image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Istanbul",
    searchName: "istanbul turkey",
    category: "historical",
    label: "Historical",
    description: "A fascinating meeting point of European and Asian history.",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Bali",
    searchName: "bali indonesia",
    category: "beach",
    label: "Beach",
    description: "Tropical beaches, temples and beautiful rice terraces.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Nepal",
    searchName: "nepal himalaya",
    category: "mountain",
    label: "Mountain",
    description: "Himalayan landscapes, trekking routes and peaceful valleys.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80"
  }
];

const categories = [
  "all",
  "beach",
  "mountain",
  "culture",
  "historical"
];

function readWishlist() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("travelnestWishlist") || "[]"
    );
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function Destinations() {
  const [params] = useSearchParams();

  const [search, setSearch] = useState(
    params.get("search") || ""
  );

  const [category, setCategory] = useState("all");

  const [wishlist, setWishlist] = useState(readWishlist);

  useEffect(() => {
    document.title = "TravelNest | Destinations";
  }, []);

  useEffect(() => {
    setSearch(params.get("search") || "");
  }, [params]);

  function toggleWishlist(name) {
    const updated = wishlist.includes(name)
      ? wishlist.filter(item => item !== name)
      : [...wishlist, name];

    setWishlist(updated);

    localStorage.setItem(
      "travelnestWishlist",
      JSON.stringify(updated)
    );
  }

  const filtered = destinations.filter((item) => {
    const matchesSearch = item.searchName.includes(
      search.toLowerCase().trim()
    );

    const matchesCategory =
      category === "all" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <SiteHeader />

      {/* PAGE HEADING */}
      <section className="page-hero">
        <p className="eyebrow">EXPLORE THE WORLD</p>
        <h1>Find your next destination</h1>
        <p>Search and filter places that match your travel mood.</p>
      </section>

      <section className="section wrap">

        {/* SEARCH AND FILTER */}
        <div className="filters">
          <input
            id="destinationSearch"
            type="search"
            placeholder="🔎 Search destinations..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <div className="filter-buttons" id="categoryFilters">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={
                  category === item
                    ? "filter active"
                    : "filter"
                }
                onClick={() => setCategory(item)}
              >
                {item === "all"
                  ? "All"
                  : item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* DESTINATION CARDS */}
        <div className="card-grid" id="destinationGrid">
          {filtered.map((item) => (
            <article
              className="destination-card searchable"
              key={item.name}
              data-name={item.searchName}
              data-category={item.category}
            >
              <img src={item.image} alt={item.name} />

              <div>
                <div className="card-top">
                  <span className="tag">{item.label}</span>

                  <button
                    className="heart wishlist"
                    type="button"
                    data-name={item.name}
                    title={
                      wishlist.includes(item.name)
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                    aria-label={
                      wishlist.includes(item.name)
                        ? `Remove ${item.name} from wishlist`
                        : `Add ${item.name} to wishlist`
                    }
                    aria-pressed={wishlist.includes(item.name)}
                    onClick={() => toggleWishlist(item.name)}
                  >
                    {wishlist.includes(item.name) ? "♥" : "♡"}
                  </button>
                </div>

                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <Link
                  to={
                    "/booking?destination=" +
                    encodeURIComponent(item.name)
                  }
                >
                  Plan this trip →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p id="noResults" className="empty">
            No destinations found.
          </p>
        )}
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
            <Link to="/packages">Packages</Link>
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
