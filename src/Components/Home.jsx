import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 flex flex-col items-center justify-center text-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1
        className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-6"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Welcome to <span className="text-indigo-600">Smart Resume Builder</span>
      </motion.h1>

      <motion.p
        className="text-lg md:text-xl text-gray-600 max-w-2xl mb-10"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Create professional resumes effortlessly. Build, customize, and download your resume in just a few clicks.
      </motion.p>

      <motion.button
        onClick={() => navigate("/signup")}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-r from-indigo-600 to-pink-500 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg"
      >
        Get Started
      </motion.button>
    </motion.div>
  );
};

export default HomePage;
