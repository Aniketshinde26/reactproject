import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "../i18n"; // Make sure to import i18n for changing languages

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/auth/register", {   
        username,
        password,
      });

      if (response.status === 201) {
        alert(t("Registration success")); // translation key
        navigate("/login");
      }
    } catch (error) {
      alert(error.response?.data?.error || t("Registration Failed")); // translation key
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center w-full bg-gray-900 p-10">
      <div className="w-full max-w-100xl bg-gray-800 shadow-lg rounded-lg p-40 text-center">  





        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-300 mb-6">Create Account</h2>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <input
              type="text"
              placeholder={t("username")}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-5 py-4 bg-gray-700 text-gray-200 border border-gray-600 rounded-md focus:ring-2 focus:ring-gray-500 focus:outline-none shadow-sm"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder={t("password")}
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
            {t("register")}
          </button>
        </form>
        <p className="mt-6 text-gray-400">
          {t("Already have account")}{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-gray-300 font-semibold px-4 py-2 text-sm bg-gray-700 rounded-md hover:bg-gray-600 transition-all duration-200"
          >
            {t("login")}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;