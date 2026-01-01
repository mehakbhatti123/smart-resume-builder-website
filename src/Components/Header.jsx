import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";

function Header() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ Check user login state from localStorage
  useEffect(() => {
    const userData = localStorage.getItem("userData");
    setIsLoggedIn(!!userData);
  }, []);

  // ✅ Logout Function
  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:5000/api/users/logout");
      localStorage.removeItem("userData");
      setIsLoggedIn(false);
      alert("Logged out successfully!");
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Something went wrong during logout!");
    }
  };

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-white/30 backdrop-blur-lg shadow-md border-b border-white/20"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* 🔹 Logo */}
        <motion.h1
          whileHover={{ scale: 1.1 }}
          onClick={() => navigate("/")}
          className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-pink-500 cursor-pointer"
        >
          ResumePro
        </motion.h1>

        {/* 🔹 Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 text-gray-800 font-medium">
          <button onClick={() => navigate("/")} className="hover:text-indigo-600 transition">
            Home
          </button>

          <button onClick={() => navigate("/dashboard")} className="hover:text-indigo-600 transition">
            Dashboard
          </button>
          <button onClick={() => navigate("/about")} className="hover:text-indigo-600 transition">
            About
          </button>
        
          <button onClick={() => navigate("/templates")} className="hover:text-indigo-600 transition">
            Templates
          </button>
         
         
          <button onClick={() => navigate("/contact")} className="hover:text-indigo-600 transition">
            Contact
          </button>
        </nav>

        {/* 🔹 Right Side Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          {!isLoggedIn ? (
            <motion.button
              onClick={() => navigate("/signup")}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-indigo-600 to-pink-500 hover:from-indigo-700 hover:to-pink-600 text-white px-5 py-2 rounded-full font-semibold shadow-md"
            >
              Get Started
            </motion.button>
          ) : (
            <motion.button
              onClick={handleLogout}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full font-semibold shadow-md"
            >
              Logout
            </motion.button>
          )}
        </div>

        {/* 🔹 Mobile Menu Button */}
        <button
          className="md:hidden text-gray-800 focus:outline-none text-2xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
      </div>

      {/* 🔹 Mobile Dropdown Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white/60 backdrop-blur-xl shadow-inner border-t border-white/20 text-center py-4 space-y-4"
        >
          <button onClick={() => navigate("/")} className="block w-full hover:text-indigo-600">
            Home
          </button>
          <button onClick={() => navigate("/about")} className="block w-full hover:text-indigo-600">
            About
          </button>
         
          <button onClick={() => navigate("/templates")} className="block w-full hover:text-indigo-600">
            Templates
          </button>
         
          
          <button onClick={() => navigate("/contact")} className="block w-full hover:text-indigo-600">
            Contact
          </button>

          {!isLoggedIn ? (
            <button
              onClick={() => navigate("/signup")}
              className="bg-gradient-to-r from-indigo-600 to-pink-500 text-white px-5 py-2 rounded-full font-semibold shadow-md"
            >
              Get Started
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-5 py-2 rounded-full font-semibold shadow-md"
            >
              Logout
            </button>
          )}
        </motion.div>
      )}
    </motion.header>
  );
}

export default Header;
