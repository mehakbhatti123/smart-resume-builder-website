import mongoose from "mongoose";

// 🔹 Define User Schema
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },
    usedTemplates: {
      type: [String], // Array of template IDs used by the user
      default: [],
    },
    resumesCreated: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// 🔹 Create Model
const User = mongoose.model("User", userSchema);

export default User;
