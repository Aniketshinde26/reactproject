import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import socket from "./socket"; // Import the shared socket instance
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTranslation } from "react-i18next";
const setupSocketListeners = () => {
  //Remove previous listeners before adding new ones
  socket.off("categoryCreated").on("categoryCreated", (data) => {
    console.log("New category added:", data);
    toast.success(` New category: ${data.name}`, { autoClose: 20000});
  });

  socket.off("categoryUpdated").on("categoryUpdated", (data) => {
    console.log("Category updated:", data);
    toast.info(` Category updated: ${data.name}`, { autoClose: 3000 });
  });

  socket.off("categoryDeleted").on("categoryDeleted", (data) => {
    console.log("Category deleted:", data);
    toast.error(` Category deleted (ID: ${data.id})`, { autoClose: 3000 });
  });

  socket.off("productCreated").on("productCreated", (data) => {
    console.log("New product added:", data);
    toast.success(` New product: ${data.name}`, { autoClose: 20000 });
  });

  socket.off("productUpdated").on("productUpdated", (data) => {
    console.log("Product updated:", data);
    toast.info(` Product updated: ${data.name}`, { autoClose: 10000 });
  });

  socket.off("productDeleted").on("productDeleted", (data) => {
    console.log("Product deleted:", data);
    toast.error(` Product deleted (ID: ${data.productId})`, { autoClose: 3000 });
  });
};

const PrivateRoute = ({ element }) => {
  return localStorage.getItem("accessToken") ? element : <Navigate to="/login" />;
};

function App() {
  const { i18n } = useTranslation();
  useEffect(() => {
    setupSocketListeners();

    // Register user ID with the socket after login
    const userId = localStorage.getItem("userId"); // Ensure userId is stored after login
    if (userId) {
      socket.emit("registerUser", userId);
    }
  }, []); // Runs only once when the app starts
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <Router>
      
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<PrivateRoute element={<Dashboard />} />} />
      </Routes>

      <ToastContainer position="top-right" theme="colored" />
    </Router>
  );
}

export default App;
