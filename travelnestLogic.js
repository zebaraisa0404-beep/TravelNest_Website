
export function initTravelNest() {

  // Mobile navigation
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
      });
    });
  }

  // Home destination search
  const homeSearch = document.getElementById("homeSearch");
  const searchBtn = document.getElementById("searchBtn");

  if (homeSearch && searchBtn) {
    const updateSearch = () => {
      const keyword = homeSearch.value.trim();

      searchBtn.href = "/destinations" +
        (keyword
          ? "?search=" + encodeURIComponent(keyword)
          : "");
    };

    homeSearch.addEventListener("input", updateSearch);

    homeSearch.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        updateSearch();
        searchBtn.click();
      }
    });
  }
}
