const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema(
  {
    candidateId: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    designation: {
      type: String,
      required: true,
    },
    dob: {
      type: String,
      default: "",
    },
    gender: {
      type: String,
      default: "",
    },
    address: {
      type: String,
      default: "",
    },
    education: {
      type: String,
      default: "",
    },
    college: {
      type: String,
      default: "",
    },
    yearOfPassing: {
      type: String,
      default: "",
    },
    experience: {
      type: String,
      default: "",
    },
    bgvStatus: {
      type: String,
      enum: ["Pending", "Documents Submitted", "Under Review", "Approved", "Rejected"],
      default: "Pending",
    },
    aadhaar: {
      type: String,
      default: "",
    },
    pan: {
      type: String,
      default: "",
    },
    degreeCertificate: {
      type: String,
      default: "",
    },
    resume: {
      type: String,
      default: "",
    },
    experienceLetter: {
      type: String,
      default: "",
    },
    remarks: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Candidate", candidateSchema);