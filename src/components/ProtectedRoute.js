import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isAuthenticated =
    localStorage.getItem("name") && localStorage.getItem("email");

  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
