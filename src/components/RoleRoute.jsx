import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

export default function RoleRoute({ requiredRoles, children }) {
  const { isAuthenticated, hasRole } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/signIn" replace state={{ from: location }} />;
  }

  if (!hasRole(requiredRoles)) {
    // Optional: redirect non-admins somewhere safe (dashboard or home)
    return <Navigate to="/" replace />;
  }

  return children;
}