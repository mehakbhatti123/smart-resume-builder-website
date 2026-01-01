import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaDownload, FaEye, FaColumns } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useResume } from "../Context/ResumeContext";
import { TemplateA, TemplateB, TemplateC, TemplateD } from "./Builder";

/**
 * Templates Page - Professional ready-to-run component
 *
 * Add to src/Components/Templates.jsx and add route "/templates" in App.jsx
 *
 * Place template thumbnail images in public/templates/
 * Example files (put your images in public/templates/):
 *  - modern-thumb.jpg
 *  - classic-thumb.jpg
 *  - minimal-thumb.jpg
 *  - creative-thumb.jpg
 *
 * Optional: adjust data array below to point to your template previews/thumbnails.
 */

const TEMPLATES = [
  {
    id: "modern",
    name: "Modern Professional",
    category: "Professional",
    thumbnail: "/images/modern.jpeg",
    description: "Clean, modern layout with bold headings and two-column sections — great for developers and consultants.",
    accent: "from-indigo-500 to-pink-500",
  },
  {
    id: "classic",
    name: "Classic Elegant",
    category: "Classic",
    thumbnail: "/images/Resume.jpeg",
    description: "A timeless one-column layout with refined typography — perfect for experienced professionals.",
    accent: "from-amber-400 to-amber-600",
  },
  {
    id: "minimal",
    name: "Minimal Clean",
    category: "Minimal",
    thumbnail: "/images/scnd.png",
    description: "Whitespace-first minimal layout focused on clarity and ATS-readability.",
    accent: "from-sky-400 to-indigo-400",
  },
  {
    id: "creative",
    name: "Creative Accent",
    category: "Creative",
    thumbnail: "/images/thrd.webp",
    description: "Bold visual hierarchy and colorful accents — ideal for designers and creative roles.",
    accent: "from-pink-400 to-purple-500",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 1) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08 } }),
};

export default function Templates() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [preview, setPreview] = useState(null); // template object
  const navigate = useNavigate();

  const categories = ["All", ...Array.from(new Set(TEMPLATES.map((t) => t.category)))];

  const filtered = TEMPLATES.filter((t) => {
    const matchesQuery = t.name.toLowerCase().includes(query.toLowerCase()) || t.description.toLowerCase().includes(query.toLowerCase());
    const matchesCat = category === "All" ? true : t.category === category;
    return matchesQuery && matchesCat;
  });

  const { resumeData } = useResume();

  const renderPreview = (t) => {
    if (!t) return null;
    if (t.id === "modern") return <div className="max-w-md mx-auto p-4 bg-white rounded shadow"><TemplateA data={resumeData} /></div>;
    if (t.id === "classic") return <div className="max-w-md mx-auto p-4 bg-white rounded shadow"><TemplateB data={resumeData} /></div>;
    if (t.id === "minimal") return <div className="max-w-md mx-auto p-4 bg-white rounded shadow"><TemplateD data={resumeData} /></div>;
    return <div className="max-w-md mx-auto p-4 bg-white rounded shadow"><TemplateC data={resumeData} /></div>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 pt-24 pb-16 px-6 md:px-20 text-gray-800">
      {/* Title + Search */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
              Resume Templates
            </h1>
            <p className="text-gray-600 mt-2 max-w-xl">
              Choose a template to start building your resume. All templates are ATS-friendly and
              professionally designed.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search templates..."
                className="pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-white shadow-sm w-72 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="py-2 px-4 rounded-lg border border-gray-200 bg-white shadow-sm focus:outline-none"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <button
              onClick={() => { setQuery(""); setCategory("All"); }}
              className="ml-2 px-4 py-2 rounded-lg bg-white border border-gray-200 shadow-sm hover:shadow-md"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((tpl, i) => (
            <motion.div
              key={tpl.id}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              className="relative bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
              whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(2,6,23,0.08)" }}
            >
              {/* thumbnail */}
              <div className="h-44 w-full overflow-hidden">
                <img
                  src={tpl.thumbnail}
                  alt={tpl.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">{tpl.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{tpl.category}</p>
                  </div>

                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${tpl.accent}`}>
                    {tpl.name === "Modern Professional" ? <FaColumns className="mr-2" /> : <FaColumns className="mr-2" />}
                    Preview
                  </div>
                </div>

                <p className="text-gray-600 mt-4 text-sm leading-relaxed">{tpl.description}</p>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <div className="flex gap-3">
                    <button
                      onClick={() => setPreview(tpl)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm hover:bg-indigo-50 transition"
                    >
                      <FaEye /> Preview
                    </button>

                    <button
                      onClick={() => navigate(`/builder/${tpl.id}`)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-pink-500 text-white text-sm shadow-sm hover:shadow-md transition"
                    >
                      Use Template
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      // show an inline sample preview in modal using live data
                      setPreview(tpl);
                    }}
                    className="px-3 py-2 rounded-lg border border-gray-200 text-sm hover:bg-gray-50 transition"
                    title="Preview in modal"
                  >
                    <FaDownload />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No results */}
        {filtered.length === 0 && (
          <div className="mt-12 text-center text-gray-500">
            No templates match your search. Try resetting filters.
          </div>
        )}
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ y: 40, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100"
            >
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <div className="flex items-center gap-4">
                  <img src={preview.thumbnail} alt={preview.name} className="w-12 h-12 object-cover rounded-md" />
                  <div>
                    <h3 className="text-lg font-semibold">{preview.name}</h3>
                    <p className="text-sm text-gray-500">{preview.category}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => navigate(`/builder/${preview.id}`)}
                    className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:shadow-md"
                  >
                    Use this template
                  </button>
                  <button
                    onClick={() => setPreview(null)}
                    className="px-4 py-2 rounded-lg border border-gray-200"
                  >
                    Close
                  </button>
                </div>
              </div>

              {/* Modal Body - preview mockup */}
              <div className="p-6 flex items-start gap-6">
                <div className="flex-1">{renderPreview(preview)}</div>
                <div className="w-1/3 hidden md:block">
                  <div className="bg-gray-50 p-4 rounded">
                    <h4 className="font-semibold mb-2">Preview Details</h4>
                    <p className="text-sm text-gray-600">This preview uses your current resume data. Click "Use this template" to apply and download the PDF.</p>
                    <div className="mt-4">
                      <h5 className="text-sm font-semibold">Tips</h5>
                      <ul className="text-sm text-gray-600 list-disc list-inside mt-2">
                        <li>Keep summary short (2-4 lines)</li>
                        <li>Use concise bullet points in experience</li>
                        <li>Prefer common fonts and avoid images for ATS</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* backdrop */}
            <motion.div
              onClick={() => setPreview(null)}
              className="fixed inset-0 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

