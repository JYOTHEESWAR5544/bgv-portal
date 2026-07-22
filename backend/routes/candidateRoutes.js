const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  addCandidate,
  getAllCandidates,
  getCandidateById,
  updateCandidate,
  reviewCandidate,
  candidateLogin,
  deleteCandidate,
} = require("../controllers/CandidateController");

router.delete(
  "/delete/:candidateId",
  deleteCandidate
);
// Candidate Login
router.post("/login", candidateLogin);

// HR Creates Candidate
router.post("/add", addCandidate);

// Get All Candidates (Dashboard)
router.get("/", getAllCandidates);

// Get Single Candidate
router.get("/:candidateId", getCandidateById);

// Candidate Submits Verification + Documents
router.put(
  "/update/:candidateId",
  upload.fields([
    { name: "aadhaar", maxCount: 1 },
    { name: "pan", maxCount: 1 },
    { name: "degreeCertificate", maxCount: 1 },
    { name: "resume", maxCount: 1 },
    { name: "experienceLetter", maxCount: 1 },
  ]),
  updateCandidate
);

// HR Review Candidate
router.put("/review/:candidateId", reviewCandidate);

module.exports = router;