import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useResume } from "../Context/ResumeContext";
import { FaEdit, FaTrash, FaPlus, FaRedo } from "react-icons/fa";
import { motion } from "framer-motion";

const Dashboard = () => {
  const { savedResumes, fetchResumes, deleteResume, loadResume, reset } = useResume();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("userData") || "{}");

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleCreateNew = () => {
    reset();
    navigate("/resume-form");
  };

  const handleEdit = (resume) => {
    loadResume(resume);
    navigate("/resume-form");
  };

  const handleDelete = (id) => {
    deleteResume(id);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 pt-28 px-6 md:px-20 pb-20">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-800 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              My Dashboard
            </h1>
            <p className="text-gray-600 mt-2 text-lg">
              Welcome back, <span className="font-semibold text-indigo-600">{user.username || "User"}</span>! Manage your resumes here.
            </p>
          </div>
          <div className="flex gap-3">
             <button
              onClick={fetchResumes}
              className="flex items-center gap-2 bg-white text-gray-600 border border-gray-300 px-4 py-3 rounded-xl hover:bg-gray-50 transition shadow-sm font-medium"
              title="Refresh List"
            >
              <FaRedo />
            </button>
            <button
              onClick={handleCreateNew}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:shadow-lg hover:scale-105 transition transform font-semibold"
            >
              <FaPlus /> Create New Resume
            </button>
          </div>
        </div>

        {/* Resumes Grid */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-4">My Saved Resumes</h2>
          
          {savedResumes.length === 0 ? (
            <div className="text-center py-16">
              <div className="mb-4 text-6xl">📄</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No resumes found</h3>
              <p className="text-gray-500 mb-6">You haven't created any resumes yet. Click the button above to get started!</p>
            </div>
          ) : (
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {savedResumes.map((resume) => (
                <motion.div 
                  key={resume._id} 
                  variants={itemVariants}
                  className="group bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                        {resume.templateId || "Custom"}
                      </div>
                      <span className="text-xs text-gray-400">
                        {new Date(resume.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <h3 className="font-bold text-xl text-gray-800 mb-1 truncate">
                      {resume.data.personal?.fullName || "Untitled Resume"}
                    </h3>
                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                      {resume.data.personal?.email || "No email"} • {resume.data.personal?.phone || "No phone"}
                    </p>
                  </div>

                  <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100">
                    <button
                      onClick={() => handleEdit(resume)}
                      className="flex-1 flex items-center justify-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-100 transition font-medium"
                    >
                      <FaEdit /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(resume._id)}
                      className="flex items-center justify-center gap-2 bg-red-50 text-red-500 px-4 py-2 rounded-lg hover:bg-red-100 transition hover:text-red-600"
                      title="Delete Resume"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
