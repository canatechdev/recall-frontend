import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiShoppingCart, FiUser, FiSearch } from "react-icons/fi";
import { useAuth } from "../../../context/AuthContext";
import UserDropdown from "./UserDropdown";
import "./Navicons.css";

const Navicons = React.memo(({ toggleSearch, openLogin }) => {

  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  /* 🔥 CLOSE DROPDOWN ON OUTSIDE CLICK + ESC */
  useEffect(() => {

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };

  }, []);

  return (
    <div className="nav-icons">

      {/* MOBILE SEARCH BUTTON */}
      <button
        className="mobile-search-icon"
        onClick={toggleSearch}
        aria-label="Open search"
      >
        <FiSearch />
      </button>

      {/* WISHLIST */}
      <Link to="/wishlist" aria-label="Wishlist">
        <FiHeart />
      </Link>

      {/* CART */}
      <Link to="/cart" aria-label="Shopping cart">
        <FiShoppingCart />
      </Link>

      {/* ACCOUNT / DROPDOWN */}
<div ref={dropdownRef} className="nav-user-wrapper">
        {user ? (
        <button
  className="avatar-btn"
  aria-label="User menu"
  onClick={() => setOpen(prev => !prev)}
>

  <span className="avatar-circle">
    {user?.user?.name
      ? user.user.name.charAt(0).toUpperCase()
      : user?.user?.email?.charAt(0).toUpperCase()
    }
  </span>

  <span className="avatar-name">
    {user?.user?.name || user?.user?.email?.split("@")[0]}
  </span>

</button>
        ) : (
          <button
            aria-label="Login"
            onClick={openLogin}
          >
            <FiUser />
          </button>
        )}

        {user && open && (
          <UserDropdown close={() => setOpen(false)} />
        )}

      </div>

    </div>
  );
});

export default Navicons;