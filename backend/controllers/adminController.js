const Candidate = require("../models/Candidate");
const Project = require("../models/Project");
const HR = require("../models/HR");

exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  if (email === "5544@gmail.com" && password === "5544") {
    return res.status(200).json({
      success: true,
      message: "Admin Login Successful",
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid Admin Credentials",
  });
};

// Dashboard Statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const totalHR = await HR.countDocuments();
    const totalCandidates = await Candidate.countDocuments();
    const totalProjects = await Project.countDocuments();

    const approved = await Candidate.countDocuments({
      bgvStatus: "Approved",
    });

    const pending = await Candidate.countDocuments({
      bgvStatus: "Pending",
    });

    const rejected = await Candidate.countDocuments({
      bgvStatus: "Rejected",
    });

    res.json({
      totalHR,
      totalCandidates,
      totalProjects,
      approved,
      pending,
      rejected,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};