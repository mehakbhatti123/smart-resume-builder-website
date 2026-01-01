import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import axios from "axios"; // 🔥 Added this

const SignupPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    
  });

  const [error, setError] = useState(""); // 🔥 For showing backend error

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // clear previous

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      console.log("Submitting:", {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      // <-- FIXED: send `username` (backend expects `username`, not `name`)
      const response = await axios.post(
        "http://localhost:5000/api/users/register",
        {
          username: formData.username,
          email: formData.email,
          password: formData.password,
        },
        { timeout: 8000 }
      );

      console.log("Axios response:", response);
      // backend returns JSON with success and message
      if (response.data && response.data.success) {
        alert("✅ Account created successfully!");
        setFormData({ username: "", email: "", password: "", confirmPassword: "", date: "" });
        setError("");
      } else {
        const msg = response.data?.message || "Unknown response";
        setError(msg);
        console.warn("Registration failed:", response.data);
      }
    } catch (err) {
      // Show everything possible
      console.error("Request error object:", err);
      if (err.response) {
        // Server responded with non-2xx
        console.error("Server response data:", err.response.data);
        setError(err.response.data?.message || JSON.stringify(err.response.data) || "Server error");
      } else if (err.request) {
        // No response (network issue)
        console.error("No response (request):", err.request);
        setError("No response from server. Is backend running?");
      } else {
        // Something else
        setError(err.message || "Unknown error");
      }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-gray-100"
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
      >
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-center">
          <motion.h1 className="text-3xl font-bold text-white">
            Create Account
          </motion.h1>
        </div>

        <div className="p-6">
          {/* 🔥 Error Message */}
          {error && (
            <div className="bg-red-100 text-red-700 p-2 rounded mb-3 text-center font-medium">
              {error}
            </div>
          )}

          <motion.form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: "Username", name: "username", type: "text", placeholder: "Enter your username" },
              { label: "Email", name: "email", type: "email", placeholder: "Enter your email" },
              { label: "Password", name: "password", type: "password", placeholder: "Enter your password" },
              { label: "Confirm Password", name: "confirmPassword", type: "password", placeholder: "Confirm your password" },
             
            ].map((input, index) => (
              <motion.div key={index} variants={fadeUp}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {input.label}
                </label>
                <input
                  type={input.type}
                  name={input.name}
                  value={formData[input.name]}
                  onChange={handleChange}
                  placeholder={input.placeholder}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none transition-all duration-300 ease-in-out"
                />
              </motion.div>
            ))}

            <motion.button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold shadow-md mt-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Create Account
            </motion.button>
          </motion.form>

          <motion.div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-600 font-semibold hover:text-blue-800"
              >
                Login
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SignupPage;
