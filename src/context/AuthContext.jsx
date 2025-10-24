import React, { createContext, useState, useEffect } from "react";
import jwt_decode from "jwt-decode";
import API from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("access");
    if (token) {
      try {
        return jwt_decode(token);
      } catch {
        return null;
      }
    }
    return null;
  });

  const login = async (username, password) => {
    try {
      const res = await API.post("token/", { username, password });
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);

      const decoded = jwt_decode(res.data.access);
      setUser(decoded);
      return true;
    } catch (err) {
      console.error("Login failed:", err);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};