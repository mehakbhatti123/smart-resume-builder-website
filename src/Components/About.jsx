import React from "react";
import { motion } from "framer-motion";
import {
  FaBrain,
  FaBolt,
  FaPalette,
  FaReact,
  FaNodeJs,
  FaCss3Alt,
  FaRobot,
} from "react-icons/fa";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-blue-100 text-gray-800">
      {/* 🌟 Hero Section */}
      <div className="relative h-[70vh] w-full">
        <img
          src="/images/thrd.webp"   alt="About Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center text-white px-6">
          <motion.h1
  className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-indigo-400 via-pink-500 to-purple-500 bg-clip-text text-transparent drop-shadow-lg"
  initial={{ opacity: 0, y: -40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
>
  Empowering Careers with Smart AI Resumes
</motion.h1>

          <motion.p
            className="text-lg md:text-xl max-w-3xl text-gray-200"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Build beautiful, optimized, and intelligent resumes in minutes.
          </motion.p>

          <motion.div
            className="mt-10 animate-bounce"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <span className="text-white text-3xl">↓</span>
          </motion.div>
        </div>
      </div>

      {/* 💼 Project Description */}
      <motion.div
        className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-10 mt-20"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold text-indigo-700 mb-6 text-center">
          Our Mission
        </h2>
        <p className="text-gray-700 leading-relaxed mb-6 text-center">
          <strong>ResumePro</strong> is designed to simplify the resume-building
          process using AI intelligence. We help job seekers craft stunning,
          ATS-optimized resumes effortlessly — ensuring every profile stands
          out.
        </p>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mt-10">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="p-6 bg-indigo-50 rounded-xl shadow-sm"
          >
            <FaBrain className="text-indigo-600 text-4xl mx-auto mb-3" />
            <h4 className="font-semibold text-gray-800 mb-2">
              AI-Powered Insights
            </h4>
            <p className="text-gray-600 text-sm">
              Get real-time suggestions to improve your resume impact.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.1 }}
            className="p-6 bg-indigo-50 rounded-xl shadow-sm"
          >
            <FaBolt className="text-yellow-500 text-4xl mx-auto mb-3" />
            <h4 className="font-semibold text-gray-800 mb-2">
              Lightning Fast
            </h4>
            <p className="text-gray-600 text-sm">
              Create your resume in minutes, not hours — with live preview.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.1 }}
            className="p-6 bg-indigo-50 rounded-xl shadow-sm"
          >
            <FaPalette className="text-pink-500 text-4xl mx-auto mb-3" />
            <h4 className="font-semibold text-gray-800 mb-2">Modern Design</h4>
            <p className="text-gray-600 text-sm">
              Choose from sleek templates designed to impress employers.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* 👩‍💻 Developer Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mt-24 px-6 mb-20">
        {/* Dev 1 */}
        <motion.div
          className="bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-2xl transition transform hover:-translate-y-2"
          whileHover={{ scale: 1.03 }}
        >
          <motion.img
            src="/mehak.jpg"
            alt="Mehak Iqbal"
            className="w-32 h-32 rounded-full mb-6 object-cover border-4 border-indigo-600 shadow-md"
            whileHover={{ scale: 1.05 }}
          />
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">
            Mehak Iqbal
          </h3>
          <p className="text-indigo-600 font-medium mb-3">
            Frontend Developer
          </p>
          <p className="text-gray-600">
            Focused on elegant UI/UX design using React, Tailwind CSS, and modern animations.
          </p>
        </motion.div>

        {/* Dev 2 */}
        <motion.div
          className="bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-2xl transition transform hover:-translate-y-2"
          whileHover={{ scale: 1.03 }}
        >
          <motion.img
            src="/rafay.jpg"
            alt="Rafay Saleem"
            className="w-32 h-32 rounded-full mb-6 object-cover border-4 border-indigo-600 shadow-md"
            whileHover={{ scale: 1.05 }}
          />
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">
            Rafay Saleem
          </h3>
          <p className="text-indigo-600 font-medium mb-3">
            Backend Developer
          </p>
          <p className="text-gray-600">
            Expert in secure and scalable backend systems using Node.js and Express.
          </p>
        </motion.div>
      </div>

      {/* ⚙️ Tech Stack Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 py-12 text-white text-center">
        <h3 className="text-2xl font-bold mb-6">Built With Modern Tech</h3>
        <div className="flex justify-center space-x-10 text-4xl">
          <FaReact className="hover:scale-125 transition" title="React" />
          <FaNodeJs className="hover:scale-125 transition" title="Node.js" />
          <FaCss3Alt className="hover:scale-125 transition" title="Tailwind CSS" />
          <FaRobot className="hover:scale-125 transition" title="AI Tools" />
        </div>
      </div>
    </div>
  );
};

export default About;
