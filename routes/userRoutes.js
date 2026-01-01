import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_here"; // set in env in production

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
      return res.status(401).json({ success: false, message: "Not authorized, token failed" });
    }
  } else {
    return res.status(401).json({ success: false, message: "Not authorized, no token" });
  }
};

// ✅ Get Current User Profile (Protected)
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.status(200).json({ success: true, user });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// ✅ Test route
router.get("/", (req, res) => {
  res.send("User routes working!");
});

// ✅ Register route (UNCHANGED from your original)
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // validation check
    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const user = new User({ username, email, password });
    await user.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: { username, email },
    });
  } catch (error) {
    console.error("❌ Registration error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// ✅ New: Login route (added)
// Note: because register route (above) stores password directly (plaintext),
// this login compares plaintext passwords to match your "do not change" request.
// For production, switch to bcrypt hashing in register and compare here.
router.post("/login", async (req, res) => {
  
  try {
    const { emailOrUsername, password } = req.body;

    if (!emailOrUsername || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // Find user by email OR username
    const user = await User.findOne({
      $or: [{ email: emailOrUsername }, { username: emailOrUsername }],
    });

    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    // Since register saved plaintext password in your original, compare directly
    if (user.password !== password) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    // create JWT token (optional, can be used for protected routes)
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "7d" });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: { username: user.username, email: user.email },
    });
  } catch (error) {
    console.error("❌ Login error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// ✅ Logout Route (UNCHANGED)
router.post("/logout", async (req, res) => {
  try {
    // (Agar tum sessions ya tokens use karti, to unhe yahan invalidate karte)
    res.status(200).json({ success: true, message: "User logged out successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Logout failed", error: error.message });
  }
});

export default router;
