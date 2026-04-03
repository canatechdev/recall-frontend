import React from "react";
import { Link } from "react-router-dom";

// ✅ Structured menu for scalability
const menuItems = [
  { id: "Sell Mobile", label: "Sell Mobile", path: "/top-offers" },
  { id: "deals", label: "Deals of the Day", path: "/deals" },
  { id: "refurbished", label: "Refurbished Mobiles", path: "/refurbished" },
  { id: "brands", label: "Top Brands", path: "/brands" },
  { id: "why-refurbished", label: "Why Refurbished", path: "/why-refurbished" },
  { id: "b2b", label: "B2B", path: "/b2b" },
  { id: "about", label: "About Us", path: "/about" },
  { id: "more", label: "More", path: "/more" },
];

const BottomNav = ({ closeMenu = () => {} }) => {
  return (
    <ul className="bottom-nav">
      {menuItems.map((item) => (
        <li key={item.id} className="nav-item">
          <Link to={item.path} onClick={closeMenu}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default BottomNav;
