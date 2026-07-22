const express = require("express");
const router = express.Router();

const {
  loginAdmin,
  getDashboardStats,
} = require("../controllers/adminController");

// Admin Login
router.post("/login", loginAdmin);

// Admin Dashboard Stats
router.get("/dashboard", getDashboardStats);

module.exports = router;