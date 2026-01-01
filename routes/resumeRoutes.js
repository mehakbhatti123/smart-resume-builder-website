import express from "express";
import jwt from "jsonwebtoken";
import Resume from "../models/resume.js";
import User from "../models/user.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_here";

// Middleware to protect routes
const protect = (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded; // { userId: ... }
      next();
    } catch (error) {
      console.error("Token verification failed:", error);
      return res.status(401).json({ success: false, message: "Not authorized, token failed" });
    }
  } else {
    return res.status(401).json({ success: false, message: "Not authorized, no token" });
  }
};

// @desc    Create/Save a new resume
// @route   POST /api/resumes
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const { templateId, data } = req.body;

    if (!templateId || !data) {
      return res.status(400).json({ success: false, message: "Template ID and data are required" });
    }

    const resume = new Resume({
      user: req.user.userId,
      templateId,
      data,
    });

    const createdResume = await resume.save();

    // Update User Stats
    await User.findByIdAndUpdate(req.user.userId, {
      $addToSet: { usedTemplates: templateId },
      $inc: { resumesCreated: 1 },
    });

    res.status(201).json({ success: true, resume: createdResume });
  } catch (error) {
    console.error("Error creating resume:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// @desc    Get all resumes for the logged-in user
// @route   GET /api/resumes
// @access  Private
router.get("/", protect, async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user.userId }).sort({ updatedAt: -1 });
    res.status(200).json({ success: true, resumes });
  } catch (error) {
    console.error("Error fetching resumes:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// @desc    Get a single resume by ID
// @route   GET /api/resumes/:id
// @access  Private
router.get("/:id", protect, async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ success: false, message: "Resume not found" });
    }

    // Ensure the user owns the resume
    if (resume.user.toString() !== req.user.userId) {
      return res.status(401).json({ success: false, message: "Not authorized" });
    }

    res.status(200).json({ success: true, resume });
  } catch (error) {
    console.error("Error fetching resume:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// @desc    Update a resume
// @route   PUT /api/resumes/:id
// @access  Private
router.put("/:id", protect, async (req, res) => {
  try {
    const { templateId, data } = req.body;
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ success: false, message: "Resume not found" });
    }

    // Ensure the user owns the resume
    if (resume.user.toString() !== req.user.userId) {
      return res.status(401).json({ success: false, message: "Not authorized" });
    }

    resume.templateId = templateId || resume.templateId;
    resume.data = data || resume.data;

    const updatedResume = await resume.save();
    res.status(200).json({ success: true, resume: updatedResume });
  } catch (error) {
    console.error("Error updating resume:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// @desc    Delete a resume
// @route   DELETE /api/resumes/:id
// @access  Private
router.delete("/:id", protect, async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ success: false, message: "Resume not found" });
    }

    // Ensure the user owns the resume
    if (resume.user.toString() !== req.user.userId) {
      return res.status(401).json({ success: false, message: "Not authorized" });
    }

    await resume.deleteOne();

    // Update User Stats
    // Check if user has any other resumes with this templateId
    const count = await Resume.countDocuments({ user: req.user.userId, templateId: resume.templateId });
    const update = { $inc: { resumesCreated: -1 } };
    
    // If no other resumes use this template, remove it from usedTemplates
    if (count === 0) {
      update.$pull = { usedTemplates: resume.templateId };
    }
    
    await User.findByIdAndUpdate(req.user.userId, update);

    res.status(200).json({ success: true, message: "Resume removed" });
  } catch (error) {
    console.error("Error deleting resume:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

export default router;
