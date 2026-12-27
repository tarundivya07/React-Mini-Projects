import { FiHome, FiInfo } from "react-icons/fi";
import { NavLink, useFetcher, useNavigate, useSearchParams } from "react-router";
import { SearchSugg } from "../components/searchSugg";
import { searchShows } from "../api/show";
import { useEffect, useState } from "react";

const genres = [
  "Drama",
  "Comedy",
  "Action",
  "Crime",
  "Thriller",
  "Romance",
  "Adventure",
  "Mystery",
  "Fantasy",
  "Science-Fiction",
  "Horror",
  "Supernatural",
  "Family",
  "Anime",
  "Espionage",
  "History",
  "Legal",
  "Medical",
  "Music",
  "Sports",
  "War",
  "Western",
];

export let Navbar = () => {
  let [searchQuery, setSearchQuery] = useState("");
  let [searchResultShows, setSearchResultShows] = useState([]);
  let [isSearching, setisSearching] = useState(false);
  let [showAllGenres, setShowAllGenres] = useState(false);

  async function search(e) {
    let data = await searchShows(searchQuery);
    setSearchResultShows(data);
    setisSearching(true);
  }

  useEffect(() => {
    search();
  }, [searchQuery]);
  
  useEffect(() => {
    window.addEventListener("click", (e) => {

if(e.target.closest(".search-suggestions")){
setisSearching(true);
console.log("clicked inside the suggestionnnnnnnn");
}
else{
  setisSearching(false);
  console.log("clicked outside the suggestionnnnnnnn");
}
    });
  }, []);

let navigate = useNavigate();

function clickedSearch() {
  console.log(searchQuery)
    let params = new URLSearchParams({
        q: searchQuery
    });

    navigate(`/search/shows?${params.toString()}`);
    setSearchQuery("");
}
  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          ShowVerse
        </a>
        <div className="nav-search" role="search">
          <label className="visually-hidden" htmlFor="show-search">
            Search shows
          </label>
          <input
            id="show-search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
            }}
            onKeyDown={(e) => { console.log(e.key == "Enter" && clickedSearch())}}
            type="search"
            placeholder="Search shows..."
          />
          <button
          type="button"
            className="nav-search-button"
            aria-label="Search shows"
           onClick={clickedSearch}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="10.8" cy="10.8" r="6.3" />
              <path d="m15.5 15.5 4.2 4.2" />
            </svg>
          </button>
          {searchQuery.trim() && isSearching &&(
            <SearchSugg searchResultShows={searchResultShows} />
          )}
        </div>
        <div className="nav-links">
         <NavLink
            className={({ isActive }) =>
              `nav-link${isActive && (location.hash === "" || location.hash === "#top") ? " nav-link-current" : ""}`
            }
            to="/#top"
          >
            <FiHome className="nav-icon" aria-hidden="true" />
            Home
          </NavLink>
          <NavLink className="nav-link" to="#about">
            <FiInfo className="nav-icon" aria-hidden="true" />
            About
          </NavLink>
        </div>
      </nav>
      <div className="header-genres">
        <div className={`header-genres-inner page-shell${showAllGenres ? " is-expanded" : ""}`}>
          <span className="header-genres-label">GENRES</span>
          <ul
            className={`header-genre-list${showAllGenres ? " is-expanded" : ""}`}
            id="header-genre-list"
            aria-label="Genres"
          >
            {genres.map((genre) => (
              <li className="header-genre-item" key={genre}>
                <NavLink
                  className={({ isActive }) => `header-genre-chip${isActive ? " header-genre-chip-active" : ""}`}
                  to={`/shows-by-genre/${encodeURIComponent(genre)}`}
                >
                  {genre}
                </NavLink>
              </li>
            ))}
          </ul>
          <button
            className="header-genres-toggle"
            type="button"
            aria-expanded={showAllGenres}
            aria-controls="header-genre-list"
            onClick={() => setShowAllGenres((expanded) => !expanded)}
          >
            {showAllGenres ? "Show less −" : "Show more +"}
          </button>
        </div>
      </div>
    </header>
  );
};
// const [urlParams, setUrlParams] = useSearchParams();

//   searchFetcher.load(`/search/shows?q=${searchQuery}`);
