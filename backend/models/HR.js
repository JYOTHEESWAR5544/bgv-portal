const mongoose = require("mongoose");

const hrSchema = new mongoose.Schema(
  {
    hrId: {
      type: String,
      unique: true,
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    department: {
      type: String,
      default: "Background Verification",
    },

    experience: {
      type: String,
      default: "Fresher",
    },

    status: {
      type: String,
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("HR", hrSchema);