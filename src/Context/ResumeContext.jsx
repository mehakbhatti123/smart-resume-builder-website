import { createContext, useContext, useEffect, useState } from "react";

const ResumeContext = createContext();

const STORAGE_KEY = "sr_resume_data_v1";

export const ResumeProvider = ({ children }) => {
  const [resumeData, setResumeData] = useState({
    personal: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      photo: "",       // data URL
      photoShape: "circle", // or 'square'
    },
    summary: "",
    experience: [],
    education: [],
    skills: [],
  });

  const [savedResumes, setSavedResumes] = useState([]);
  const [currentResumeId, setCurrentResumeId] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setResumeData(JSON.parse(raw));
    } catch (err) {
      console.warn("Failed to load resume from localStorage", err);
    }
    fetchResumes();
  }, []);

  // Save automatically when resumeData changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
    } catch (err) {
      console.warn("Failed to save resume to localStorage", err);
    }
  }, [resumeData]);

  const getToken = () => localStorage.getItem("token");

  // Use env var or default to localhost:5000
  const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

  const saveResume = async (templateId) => {
    const token = getToken();
    if (!token) {
      alert("Please login to save your resume.");
      return;
    }

    try {
      const method = currentResumeId ? "PUT" : "POST";
      const url = currentResumeId
        ? `${API_BASE}/api/resumes/${currentResumeId}`
        : `${API_BASE}/api/resumes`;

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          templateId,
          data: resumeData,
        }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Resume saved successfully!");
        if (!currentResumeId) {
          setCurrentResumeId(data.resume._id);
        }
        fetchResumes(); // Refresh list
      } else {
        alert(data.message || "Failed to save resume");
      }
    } catch (error) {
      console.error("Save error", error);
      alert("Error saving resume");
    }
  };

  const fetchResumes = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const res = await fetch(`${API_BASE}/api/resumes`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setSavedResumes(data.resumes);
      } else if (res.status === 401) {
        // Token expired or invalid
        localStorage.removeItem("token");
        // Optional: Redirect to login or alert user
      }
    } catch (error) {
      console.error("Fetch error", error);
    }
  };

  const deleteResume = async (id) => {
    const token = getToken();
    if (!token) return;

    if (!window.confirm("Are you sure you want to delete this resume?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/resumes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setSavedResumes((prev) => prev.filter((r) => r._id !== id));
        if (currentResumeId === id) {
          setCurrentResumeId(null);
          reset();
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Delete error", error);
    }
  };

  const loadResume = (resume) => {
    setResumeData(resume.data);
    setCurrentResumeId(resume._id);
  };

  // Helper methods
  const updatePersonal = (patch) => setResumeData((d) => ({ ...d, personal: { ...d.personal, ...patch } }));
  const updateSummary = (summary) => setResumeData((d) => ({ ...d, summary }));

  const addExperience = (exp) => setResumeData((d) => ({ ...d, experience: [...d.experience, exp] }));
  const updateExperience = (index, patch) =>
    setResumeData((d) => ({ ...d, experience: d.experience.map((e, i) => (i === index ? { ...e, ...patch } : e)) }));
  const removeExperience = (index) => setResumeData((d) => ({ ...d, experience: d.experience.filter((_, i) => i !== index) }));

  const addEducation = (edu) => setResumeData((d) => ({ ...d, education: [...d.education, edu] }));
  const updateEducation = (index, patch) =>
    setResumeData((d) => ({ ...d, education: d.education.map((e, i) => (i === index ? { ...e, ...patch } : e)) }));
  const removeEducation = (index) => setResumeData((d) => ({ ...d, education: d.education.filter((_, i) => i !== index) }));

  const setSkills = (skillsArr) => setResumeData((d) => ({ ...d, skills: skillsArr }));

  // Photo helpers (data URL)
  const setProfilePicture = (dataUrl) => setResumeData((d) => ({ ...d, personal: { ...d.personal, photo: dataUrl } }));
  const removeProfilePicture = () => setResumeData((d) => ({ ...d, personal: { ...d.personal, photo: "" } }));
  const setPhotoShape = (shape) => setResumeData((d) => ({ ...d, personal: { ...d.personal, photoShape: shape } }));

  const reset = () =>
    setResumeData({
      personal: {
        fullName: "",
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        photo: "",
        photoShape: "circle",
      },
      summary: "",
      experience: [],
      education: [],
      skills: [],
    });

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        setResumeData,
        updatePersonal,
        updateSummary,
        addExperience,
        updateExperience,
        removeExperience,
        addEducation,
        updateEducation,
        removeEducation,
        setSkills,
        setProfilePicture,
        removeProfilePicture,
        setPhotoShape,
        reset,
        saveResume,
        fetchResumes,
        deleteResume,
        loadResume,
        savedResumes,
        currentResumeId,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => useContext(ResumeContext);
