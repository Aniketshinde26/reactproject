import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { SessionContext } from "./Session"; // Import session context

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(SessionContext);
  return user ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
