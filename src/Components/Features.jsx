import React from "react";
import { motion } from "framer-motion";
import { FaBrain, FaChartLine, FaFileAlt, FaMagic } from "react-icons/fa";

const Features = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 text-gray-800 px-6 py-16"
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.2 }}
    >
      {/* Heading Section */}
      <motion.div
        className="text-center mb-16"
        variants={fadeInUp}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 text-transparent bg-clip-text mb-4">
          Powerful Features to Boost Your Career 🚀
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Explore the intelligent tools and AI-powered technology that make
          ResumePro stand out from the crowd.
        </p>
      </motion.div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {/* Smart Resume Builder */}
        <motion.div
          className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300"
          variants={fadeInUp}
        >
          <FaFileAlt className="text-indigo-600 text-5xl mb-6" />
          <h3 className="text-xl font-bold mb-3">Smart Resume Builder</h3>
          <p className="text-gray-600">
            Create modern, ATS-optimized resumes in minutes with beautifully
            designed templates and AI-assisted editing.
          </p>
        </motion.div>

        {/* AI Resume Analyzer */}
        <motion.div
          className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300"
          variants={fadeInUp}
        >
          <FaBrain className="text-purple-600 text-5xl mb-6" />
          <h3 className="text-xl font-bold mb-3">AI Resume Analyzer</h3>
          <p className="text-gray-600">
            Get instant feedback with AI that scans your resume for keywords,
            clarity, and job match performance.
          </p>
        </motion.div>

        {/* Career Insights */}
        <motion.div
          className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300"
          variants={fadeInUp}
        >
          <FaChartLine className="text-green-600 text-5xl mb-6" />
          <h3 className="text-xl font-bold mb-3">Career Insights</h3>
          <p className="text-gray-600">
            Track your resume performance and get insights on how to increase
            interview calls using AI analytics.
          </p>
        </motion.div>

        {/* Magic Autofill */}
        <motion.div
          className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300"
          variants={fadeInUp}
        >
          <FaMagic className="text-pink-500 text-5xl mb-6" />
          <h3 className="text-xl font-bold mb-3">Magic Autofill</h3>
          <p className="text-gray-600">
            Just upload your LinkedIn or old resume — our AI fills in everything
            automatically to save your time.
          </p>
        </motion.div>

        {/* ATS Score Predictor */}
        <motion.div
          className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300"
          variants={fadeInUp}
        >
          <FaChartLine className="text-orange-500 text-5xl mb-6" />
          <h3 className="text-xl font-bold mb-3">ATS Score Predictor</h3>
          <p className="text-gray-600">
            Instantly predict how well your resume will perform in real hiring
            systems before applying.
          </p>
        </motion.div>

        {/* AI Suggestions */}
        <motion.div
          className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300"
          variants={fadeInUp}
        >
          <FaBrain className="text-blue-600 text-5xl mb-6" />
          <h3 className="text-xl font-bold mb-3">AI Suggestions</h3>
          <p className="text-gray-600">
            Our smart assistant gives personalized tips to improve the wording,
            design, and overall effectiveness of your resume.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Features;
