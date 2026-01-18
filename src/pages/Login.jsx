import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInstance"; // Import axios instance
import socket from "../socket"; // Import socket instance

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axiosInstance.post("http://localhost:5000/auth/login", {
        username,
        password,
      });

      console.log("Full response:", response);

      if (response.status === 200) {
        console.log("Response Data:", response.data); // Log response data

        const { accessToken, refreshToken, userId } = response.data;

        if (!accessToken || !refreshToken || !userId) {
          throw new Error("Required data is missing from response");
        }

        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", refreshToken);
        localStorage.setItem("userId", userId);

        socket.emit("registerUser", userId);

        alert("Login successful!");
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
      alert(error.response?.data?.error || "Login failed! Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center w-full bg-gray-900 p-10">
      <div className="w-full max-w-100xl bg-gray-800 shadow-lg rounded-lg p-40 text-center">
        <h2 className="text-3xl font-bold text-gray-300 mb-6">Login to Your Account</h2>
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-5 py-4 bg-gray-700 text-gray-200 border border-gray-600 rounded-md focus:ring-2 focus:ring-gray-500 focus:outline-none shadow-sm"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-5 py-4 bg-gray-700 text-gray-200 border border-gray-600 rounded-md focus:ring-2 focus:ring-gray-500 focus:outline-none shadow-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gray-600 text-white py-3 rounded-md font-semibold hover:bg-gray-700 transition-all duration-200 shadow-md"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
