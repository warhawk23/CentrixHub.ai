import React from "react";
import { Navigate } from "react-router-dom";

const AuthRoute = ({ children, redirectTo = "/dashboard" }) => {
  const isAuthenticated =
    localStorage.getItem("name") && localStorage.getItem("email");

  return isAuthenticated ? <Navigate to={redirectTo} /> : children;
};

export default AuthRoute;
