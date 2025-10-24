import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center">
      <div className="flex items-center gap-6">
        <Link to="/" className="text-xl font-semibold">CRM</Link>
        {user && (
          <Link to="/clients" className="hover:underline">Clients</Link>
        )}
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-gray-300">{user.username} ({user.role})</span>
            <button onClick={onLogout} className="bg-red-600 px-3 py-1 rounded">Logout</button>
          </>
        ) : (
          <Link to="/login" className="bg-blue-600 px-3 py-1 rounded">Login</Link>
        )}
      </div>
    </nav>
  );
}