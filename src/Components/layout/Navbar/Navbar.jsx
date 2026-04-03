import React, { useState, useEffect } from "react";
import "./Navbar.css";

import Logo from "./Logo";
import SearchBar from "./SearchBar";
import Navicons from "./Navicons";
import BottomNav from "./BottomNav";
import LoginModal from "./LoginModal";import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {

  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [query, setQuery] = useState("");
const [loginOpen, setLoginOpen] = useState(false);  /* -----------------------------
     TOGGLE MENU
  ----------------------------- */
  const toggleMenu = () => {
    setMobileMenu(prev => !prev);
    setMobileSearch(false);
  };

  /* -----------------------------
     TOGGLE SEARCH
  ----------------------------- */
  const toggleSearch = () => {
    setMobileSearch(prev => !prev);
    setMobileMenu(false);
  };

  /* -----------------------------
     CLOSE EVERYTHING
  ----------------------------- */
  const closeAll = () => {
    setMobileMenu(false);
    setMobileSearch(false);
  };

  /* -----------------------------
     ESC KEY CLOSE
  ----------------------------- */
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeAll();
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  /* -----------------------------
     BODY SCROLL LOCK
  ----------------------------- */
  useEffect(() => {
    document.body.style.overflow =
      (mobileMenu || mobileSearch) ? "hidden" : "auto";
  }, [mobileMenu, mobileSearch]);

  return (
    <nav className="navbar">

      {/* ========= TOP NAV ========= */}
      <div className="navbar-top container">

        {/* LEFT */}
        <div className="nav-left">

          <button
            className="hamburger"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <FiX /> : <FiMenu />}
          </button>

          <Logo />

        </div>

        {/* DESKTOP SEARCH */}
        <SearchBar />

        {/* RIGHT ICONS */}
<Navicons 
  toggleSearch={toggleSearch}
  openLogin={() => setLoginOpen(true)}
/>
      </div>

      {/* ========= DESKTOP MENU ========= */}
      <BottomNav />

      {/* ========= OVERLAY ========= */}
      {(mobileMenu || mobileSearch) && (
        <div
          className="mobile-overlay"
          onClick={closeAll}
        />
      )}

      {/* ========= MOBILE DRAWER ========= */}
      <aside className={`mobile-menu ${mobileMenu ? "active" : ""}`}>
        <BottomNav closeMenu={closeAll} />
      </aside>

      {/* ========= MOBILE SEARCH ========= */}
      {mobileSearch && (
        <div className="mobile-search active">

          <input
            type="text"
            placeholder='Search for "iPhone"...'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />

          <button
            className="close-search"
            aria-label="Close search"
            onClick={() => setMobileSearch(false)}
          >
            <FiX />
          </button>

        </div>
      )}
<LoginModal 
  isOpen={loginOpen} 
  onClose={()=>setLoginOpen(false)} 
/>
    </nav>
  );
};

export default Navbar;