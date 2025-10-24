import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

/**
 * requiredRole: string or array of allowed roles
 */
export default function ProtectedRoute({ children, requiredRole = null }) {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/login" replace />;

  if (requiredRole) {
    const allowed = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    if (!allowed.includes(user.role)) {
      return <div className="p-8 text-center text-red-500">Access Denied</div>;
    }
  }

  return children;
}