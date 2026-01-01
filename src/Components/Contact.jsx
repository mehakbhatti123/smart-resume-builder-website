import React from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaEnvelope, FaTwitter, FaFacebook } from "react-icons/fa";

const Contact = () => {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  const [previewUrl, setPreviewUrl] = React.useState('');

  // Use Vite env variable for backend base URL, fallback to localhost:5000 (standard backend port)
  const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 text-gray-800 py-16 px-6 md:px-20">
      {/* Page Title */}
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center text-indigo-700 mb-12"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        Contact Us
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Left Side - Contact Form */}
        <motion.div
          className="bg-white shadow-lg rounded-2xl p-8 backdrop-blur-sm bg-opacity-90"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          }}
        >
          <h3 className="text-2xl font-semibold text-indigo-700 mb-6 text-center">
            Get In Touch 💌
          </h3>

          <form className="space-y-5" onSubmit={async (e) => {
              e.preventDefault();
              setError('');
              setSuccess('');
              if (!name || !email || !message) {
                setError('Please fill in all fields.');
                return;
              }
              setLoading(true);
              try {
                const res = await fetch(`${API_BASE}/api/contact`, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ name, email, message }),
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Failed to send');
                if (data.previewUrl) {
                  setPreviewUrl(data.previewUrl);
                  setSuccess('Message sent — preview available (Ethereal).');
                } else {
                  setPreviewUrl('');
                  setSuccess('Message sent — we will get back to you soon.');
                }
                setName(''); setEmail(''); setMessage('');
              } catch (err) {
                console.error('Contact form error:', err);
                setPreviewUrl('');
                const msg = (err && err.message) ? err.message : '';
                // Generic error message for users, avoiding technical details about backend connection
                setError('Failed to send message. Please check your network connection or try again later.');
              } finally {
                setLoading(false);
              }
            }}>

            {/* Full Name */}
            <motion.div>
              <label className="block text-gray-700 font-medium mb-2">
                Full Name
              </label>
              <motion.input
                type="text"
                placeholder="Enter your name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 outline-none transition-all duration-300 ease-in-out"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0px 0px 15px rgba(99,102,241,0.3)",
                  borderColor: "#6366F1",
                  backgroundColor: "#ffffff",
                }}
                whileFocus={{
                  scale: 1.03,
                  boxShadow: "0px 0px 18px rgba(79,70,229,0.45)",
                  borderColor: "#4F46E5",
                  backgroundColor: "#ffffff",
                }}
              />
            </motion.div>

            {/* Email Address */}
            <motion.div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>
              <motion.input
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 outline-none transition-all duration-300 ease-in-out"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0px 0px 15px rgba(99,102,241,0.3)",
                  borderColor: "#6366F1",
                  backgroundColor: "#ffffff",
                }}
                whileFocus={{
                  scale: 1.03,
                  boxShadow: "0px 0px 18px rgba(79,70,229,0.45)",
                  borderColor: "#4F46E5",
                  backgroundColor: "#ffffff",
                }}
              />
            </motion.div>

            {/* Message */}
            <motion.div>
              <label className="block text-gray-700 font-medium mb-2">
                Message
              </label>
              <motion.textarea
                rows="5"
                placeholder="Write your message..."
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 outline-none resize-none transition-all duration-300 ease-in-out"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0px 0px 15px rgba(99,102,241,0.3)",
                  borderColor: "#6366F1",
                  backgroundColor: "#ffffff",
                }}
                whileFocus={{
                  scale: 1.03,
                  boxShadow: "0px 0px 18px rgba(79,70,229,0.45)",
                  borderColor: "#4F46E5",
                  backgroundColor: "#ffffff",
                }}
              ></motion.textarea>
            </motion.div>

            {/* Error / Success */}
            {error && <div className="text-red-600 text-sm">{error}</div>}
            {success && <div className="text-green-600 text-sm">{success}</div>}
            {previewUrl && <div className="mt-1"><a href={previewUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-700 text-sm underline">View test email (Ethereal)</a></div>}

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold shadow-md hover:from-blue-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-60"
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 8px 25px rgba(99,102,241,0.4)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              {loading ? 'Sending...' : 'Send Message'}
            </motion.button>
          </form>
        </motion.div>

        {/* Right Side - Contact Info */}
        <motion.div
          className="flex flex-col justify-center bg-white shadow-lg rounded-2xl p-8 text-center backdrop-blur-sm bg-opacity-90"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          }}
        >
          <h3 className="text-2xl font-semibold text-indigo-700 mb-6">
            Let’s Connect 🌐
          </h3>
          <p className="text-gray-600 mb-8">
            We’d love to hear from you! Whether you have a question about
            features, pricing, or anything else — our team is ready to help.
          </p>

          {/* Social Media Icons */}
          <div className="flex justify-center space-x-6 text-3xl">
            <motion.a
              href="https://www.instagram.com/resum_012?igsh=MW8wNWk5enNpYnF1aA=="
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="text-pink-500 hover:text-pink-600 transition-transform duration-200"
            >
              <FaInstagram />
            </motion.a>

            <motion.a
              href="mailto:mehakiqbal99000@gmail.com"
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="text-indigo-600 hover:text-indigo-700 transition-transform duration-200"
            >
              <FaEnvelope />
            </motion.a>

            <motion.a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="text-sky-500 hover:text-sky-600 transition-transform duration-200"
            >
              <FaTwitter />
            </motion.a>

            <motion.a
              href="https://facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="text-blue-600 hover:text-blue-700 transition-transform duration-200"
            >
              <FaFacebook />
            </motion.a>
          </div>

          {/* Contact Details */}
          <div className="mt-8 text-gray-700 space-y-2">
            <p>📍 Wazirabad / JalalPur, Pakistan</p>
            <p>📧 resumepro012@gmail.com</p>
            <p>📞 +92 300 1234567</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
