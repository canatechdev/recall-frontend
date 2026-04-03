import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

const SearchBar = React.memo(() => {

  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  /* -----------------------------
     HANDLE SEARCH SUBMIT
  ----------------------------- */
  const handleSearch = (e) => {
    e.preventDefault();

    const trimmed = query.trim();
    if (!trimmed) return;

    // redirect to search results page
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <form className="search-bar" onSubmit={handleSearch} role="search">

      <input
        type="text"
        placeholder='Search for "OnePlus" & more'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search products"
      />

      <button
        type="submit"
        className="search-icon"
        aria-label="Search"
      >
        <FiSearch />
      </button>

    </form>
  );
});

export default SearchBar;