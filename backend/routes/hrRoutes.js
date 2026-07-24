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

// HR Routes
router.post("/", addHR);

router.get("/", getAllHRs);

router.get("/:id", getHRById);

router.put("/:id", updateHR);

router.delete("/:id", deleteHR);

router.post("/login", loginHR);

module.exports = router;