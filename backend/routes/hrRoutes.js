const express = require("express");

const router = express.Router();

const {
  addHR,
  getAllHRs,
  getHRById,
  updateHR,
  deleteHR,
  loginHR,
} = require("../controllers/hrController");


router.post("/login", loginHR);

// Add HR
router.post("/", addHR);

// Get all HRs
router.get("/", getAllHRs);

// Get single HR
router.get("/:id", getHRById);

// Update HR
router.put("/:id", updateHR);

// Delete HR
router.delete("/:id", deleteHR);

module.exports = router;