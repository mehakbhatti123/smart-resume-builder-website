import React from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative text-white mt-20 overflow-hidden">
      {/* 🌊 Soft Wave Divider */}
      <div className="absolute -top-1 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg
          className="relative block w-[calc(120%+1.3px)] h-20"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31.56,743.84,14.19c-82.1-17.73-168.06-13.77-250.45,3.81C407.8,36.63,331.26,73.27,250.93,89.6c-86.43,17.6-172,4.31-250.93-12.27V0H1200V27.35C1135.5,56.61,1054.29,109.79,985.66,92.83Z"
            className="fill-pink-400"
          ></path>
        </svg>
      </div>

      {/* 🌈 Footer Section */}
      <motion.div
        className="relative bg-gradient-to-br from-pink-400 via-purple-500 to-sky-500 bg-opacity-90 backdrop-blur-lg py-12 px-8 text-center shadow-[0_0_40px_rgba(255,255,255,0.2)]"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Logo / Brand */}
        <h3 className="text-3xl md:text-4xl font-extrabold mb-4 bg-gradient-to-r from-yellow-200 via-white to-pink-100 text-transparent bg-clip-text drop-shadow-lg">
          ResumePro
        </h3>

        {/* 🔗 Nav Links */}
        <div className="flex justify-center flex-wrap gap-6 mb-8 text-sm font-medium text-white/90">
          {["Home", "About", "Features", "Contact"].map((link, i) => (
            <motion.a
              key={i}
              href={`/${link.toLowerCase()}`}
              whileHover={{
                scale: 1.1,
                color: "#fff",
                textShadow: "0px 0px 10px rgba(255,255,255,0.9)",
              }}
              transition={{ type: "spring", stiffness: 300 }}
              className="hover:text-white transition duration-200"
            >
              {link}
            </motion.a>
          ))}
        </div>

        {/* 🔹 Social Icons */}
        <div className="flex justify-center space-x-6 mb-6">
          {[
            { icon: <FaFacebookF />, color: "from-blue-400 to-indigo-400" },
            { icon: <FaTwitter />, color: "from-sky-300 to-sky-400" },
            { icon: <FaInstagram />, color: "from-pink-500 to-orange-400" },
            { icon: <FaLinkedinIn />, color: "from-blue-600 to-cyan-400" },
          ].map((item, i) => (
            <motion.a
              key={i}
              href="#"
              whileHover={{
                scale: 1.3,
                rotate: 5,
                textShadow: "0px 0px 15px rgba(255,255,255,0.8)",
              }}
              className={`text-white text-2xl p-3 rounded-full bg-gradient-to-br ${item.color} shadow-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] transition duration-300`}
            >
              {item.icon}
            </motion.a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-xs md:text-sm text-white/90">
          © {new Date().getFullYear()} ResumePro. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
}

export default Footer;
