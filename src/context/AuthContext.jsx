import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("auth");
    return saved ? JSON.parse(saved) : null;
  });

  /* ✅ LOGIN */
  const login = (userData, token) => {

    const authData = {
      user: userData,
      token: token
    };

    setUser(authData);

    // store full object
    localStorage.setItem("auth", JSON.stringify(authData));

    // 🔥 ALSO store token separately for Axios interceptor
    localStorage.setItem("recello_token", token);
  };

  /* ✅ LOGOUT */
  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth");
    localStorage.removeItem("recello_token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);