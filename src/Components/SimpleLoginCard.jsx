import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const SimpleLoginCard = () => {
  const [formData, setFormData] = useState({
    emailOrUsername: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // UPDATED: use backend login endpoint
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      // adjust URL if your API is hosted elsewhere, e.g. http://localhost:5000/api/users/login
      const res = await fetch(" http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          emailOrUsername: formData.emailOrUsername,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed. Check credentials.");
        setLoading(false);
        return;
      }

      // save token (if provided) and user data locally
      if (data.token) localStorage.setItem("token", data.token);
      if (data.user) localStorage.setItem("userData", JSON.stringify(data.user));

      alert(`Welcome back, ${data.user?.username || formData.emailOrUsername}!`);
      setLoading(false);
      navigate("/Dashboard");
    } catch (err) {
      console.error("Login error:", err);
      alert("An error occurred while logging in. Try again.");
      setLoading(false);
    }
  };

  // Animation Variants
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
      {/* Login Card */}
      <motion.div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 border border-gray-100"
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        whileHover={{ scale: 1.02, boxShadow: "0px 8px 25px rgba(0,0,0,0.1)" }}
      >
        {/* Title */}
        <motion.h1
          className="text-3xl font-bold text-center text-gray-800 mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          whileHover={{ scale: 1.05 }}
        >
          Welcome Back 👋
        </motion.h1>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-6"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1 }}
        >
          {/* Email or Username */}
          <motion.div variants={fadeUp}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email or Username
            </label>
            <motion.input
              type="text"
              name="emailOrUsername"
              value={formData.emailOrUsername}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 hover:bg-white focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 ease-in-out"
              placeholder="Enter your email or username"
              required
              whileHover={{ scale: 1.02 }}
              whileFocus={{ scale: 1.03 }}
            />
          </motion.div>

          {/* Password */}
          <motion.div variants={fadeUp}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <motion.input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 hover:bg-white focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 ease-in-out"
              placeholder="Enter your password"
              required
              whileHover={{ scale: 1.02 }}
              whileFocus={{ scale: 1.03 }}
            />
          </motion.div>

          {/* Button */}
          <motion.button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold shadow-md hover:from-blue-700 hover:to-purple-700 transition-all duration-300 ease-in-out"
            whileHover={{ scale: 1.05, boxShadow: "0px 6px 20px rgba(99,102,241,0.5)" }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log In"}
          </motion.button>

          {/* Forgot Password */}
          <motion.div
            className="text-center"
            variants={fadeUp}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <a
              href="#"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium transition duration-200"
            >
              Forgot password?
            </a>
          </motion.div>
        </motion.form>
      </motion.div>
    </motion.div>
  );
};

export default SimpleLoginCard;
