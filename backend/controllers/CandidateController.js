const bcrypt = require("bcryptjs");
const Candidate = require("../models/Candidate");
const sendEmail = require("../utils/sendEmail");

// Generate Temporary Password
const generatePassword = () => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$";

  let password = "";

  for (let i = 0; i < 8; i++) {
    password += chars.charAt(
      Math.floor(Math.random() * chars.length)
    );
  }

  return password;
};

// =============================
// Add Candidate
// =============================
const addCandidate = async (req, res) => {
  try {
    // Check duplicate Candidate ID
    const existingCandidateId = await Candidate.findOne({
      candidateId: req.body.candidateId,
    });

    if (existingCandidateId) {
      return res.status(400).json({
        success: false,
        message: "Candidate ID already exists",
      });
    }

    // Check duplicate Email
    const existingEmail = await Candidate.findOne({
      email: req.body.email,
    });

    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: "Candidate Email already exists",
      });
    }

    const plainPassword = generatePassword();
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const candidate = new Candidate({
      ...req.body,
      password: hashedPassword,
    });

    await candidate.save();

    await sendEmail(
      candidate.email,
      "Background Verification Request",
      `Hello ${candidate.fullName},

Your Background Verification has been initiated.

Candidate ID : ${candidate.candidateId}
Temporary Password : ${plainPassword}

Please login using the link below:
https://bgv-portal-five.vercel.app/candidate-login

Regards,
HR Team`
    );

    res.status(201).json({
      success: true,
      message: "Candidate Added Successfully",
      data: candidate,
    });
  } catch (error) {
    // Race-condition safety net: if two submits slip past the earlier
    // findOne() checks at nearly the same time, Mongo's unique index
    // is the final guard and throws E11000 instead of a clean message.
    // Convert that into the same friendly "already exists" response.
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || {})[0] || "Field";
      return res.status(400).json({
        success: false,
        message: `${field} already exists`,
      });
    }

    res.status(500).json({ success: false, message: error.message });
  }
};

// =============================
// Get All Candidates
// =============================
const getAllCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: candidates,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// =============================
// Get Single Candidate
// =============================
const getCandidateById = async (req, res) => {
  try {
    const candidate = await Candidate.findOne({ candidateId: req.params.candidateId });

    if (!candidate) {
      return res.status(404).json({ success: false, message: "Candidate Not Found" });
    }

    res.status(200).json({ success: true, data: candidate });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// =============================
// Update Candidate
// =============================
const updateCandidate = async (req, res) => {
  try {
    const {
      fullName, email, phone, company, designation, dob, gender,
      address, education, college, yearOfPassing, experience,
    } = req.body;

    const updateData = {
      fullName, email, phone, company, designation, dob, gender,
      address, education, college, yearOfPassing, experience,
      bgvStatus: "Documents Submitted",
    };

    if (req.files?.aadhaar) updateData.aadhaar = req.files.aadhaar[0].filename;
    if (req.files?.pan) updateData.pan = req.files.pan[0].filename;
    if (req.files?.degreeCertificate) updateData.degreeCertificate = req.files.degreeCertificate[0].filename;
    if (req.files?.resume) updateData.resume = req.files.resume[0].filename;
    if (req.files?.experienceLetter) updateData.experienceLetter = req.files.experienceLetter[0].filename;

    const candidate = await Candidate.findOneAndUpdate(
      { candidateId: req.params.candidateId },
      updateData,
      { new: true }
    );

    if (!candidate) {
      return res.status(404).json({ success: false, message: "Candidate Not Found" });
    }

    res.status(200).json({
      success: true,
      message: "Verification Submitted Successfully",
      data: candidate,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// =============================
// HR Review Candidate
// =============================
const reviewCandidate = async (req, res) => {
  try {
    const { bgvStatus, remarks } = req.body;

    const candidate = await Candidate.findOneAndUpdate(
      { candidateId: req.params.candidateId },
      { bgvStatus, remarks },
      { new: true }
    );

    if (!candidate) {
      return res.status(404).json({
        success: false,
        message: "Candidate Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Review Submitted Successfully",
      data: candidate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =============================
// Delete Candidate
// =============================
const deleteCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findOneAndDelete({
      candidateId: req.params.candidateId,
    });

    if (!candidate) {
      return res.status(404).json({
        success: false,
        message: "Candidate Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Candidate Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =============================
// Candidate Login
// =============================
const candidateLogin = async (req, res) => {
  try {
    const { candidateId, password } = req.body;
    const candidate = await Candidate.findOne({ candidateId });

    if (!candidate) {
      return res.status(404).json({ success: false, message: "Invalid Candidate ID" });
    }

    const isMatch = await bcrypt.compare(password, candidate.password);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid Password" });
    }

    res.status(200).json({
      success: true,
      message: "Login Successful",
      data: {
        candidateId: candidate.candidateId,
        fullName: candidate.fullName,
        email: candidate.email,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  addCandidate,
  getAllCandidates,
  getCandidateById,
  updateCandidate,
  reviewCandidate,
  candidateLogin,
  deleteCandidate,
};