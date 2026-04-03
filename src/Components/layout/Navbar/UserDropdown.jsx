import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import "./UserDropdown.css";

const UserDropdown = ({ close }) => {

  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();                 // AuthContext already clears storage
    alert("Logged out successfully 👋");   // ✅ success message
    close();
  };

  return (
    <div className="user-dropdown">

      <div className="user-header">
        👤 Hi {user?.user?.name || user?.user?.email?.split("@")[0] || "User"}
      </div>

      <div className="divider"></div>

      <Link to="/profile" onClick={close}>Profile</Link>
      <Link to="/orders" onClick={close}>Orders</Link>

      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>

    </div>
  );
};

export default UserDropdown;