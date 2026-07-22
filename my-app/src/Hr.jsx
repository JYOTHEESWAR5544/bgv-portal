import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import jsPDF from "jspdf";
import { toast } from "react-toastify";

function Hr() {
  const navigate = useNavigate();
  const { candidateId } = useParams();

  const [candidate, setCandidate] = useState(null);

  const [review, setReview] = useState({
    bgvStatus: "Pending",
    remarks: "",
  });

  // Wrapped in useCallback to resolve ESLint missing dependency warning
  const fetchCandidate = useCallback(async () => {
    try {
      const res = await axios.get(
        `https://bgv-portal.onrender.com/api/candidates/${candidateId}`
      );

      setCandidate(res.data.data);

      setReview({
        bgvStatus: res.data.data.bgvStatus || "Pending",
        remarks: res.data.data.remarks || "",
      });
    } catch (error) {
      console.log(error);
      toast.error("Failed to load candidate details.");
    }
  }, [candidateId]);

  useEffect(() => {
    fetchCandidate();
  }, [fetchCandidate]);

  const handleChange = (e) => {
    setReview({
      ...review,
      [e.target.name]: e.target.value,
    });
  };

  const submitReview = async () => {
    try {
      await axios.put(
        `https://bgv-portal.onrender.com/api/candidates/review/${candidateId}`,
        {
          bgvStatus: review.bgvStatus,
          remarks: review.remarks,
        }
      );

      toast.success("Review Submitted Successfully");
    } catch (error) {
      console.log(error);
      toast.error("Failed to Submit Review");
    }
  };

  // ================= PDF DOWNLOAD =================

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("BACKGROUND VERIFICATION REPORT", 20, 20);

    doc.setFontSize(14);
    doc.text("Candidate Information", 20, 35);

    doc.setFontSize(12);

    doc.text(`Candidate ID : ${candidate.candidateId}`, 20, 45);
    doc.text(`Name : ${candidate.fullName}`, 20, 55);
    doc.text(`Email : ${candidate.email}`, 20, 65);
    doc.text(`Phone : ${candidate.phone}`, 20, 75);
    doc.text(`Date of Birth : ${candidate.dob}`, 20, 85);
    doc.text(`Gender : ${candidate.gender}`, 20, 95);
    doc.text(`Address : ${candidate.address}`, 20, 105);

    doc.setFontSize(14);
    doc.text("Education Details", 20, 120);

    doc.setFontSize(12);

    doc.text(`Qualification : ${candidate.education}`, 20, 130);
    doc.text(`College : ${candidate.college}`, 20, 140);
    doc.text(`Year Of Passing : ${candidate.yearOfPassing}`, 20, 150);

    doc.setFontSize(14);
    doc.text("Employment Details", 20, 165);

    doc.setFontSize(12);

    doc.text(`Company : ${candidate.company}`, 20, 175);
    doc.text(`Designation : ${candidate.designation}`, 20, 185);
    doc.text(`Experience : ${candidate.experience}`, 20, 195);

    // ---------- Second Page ----------

    doc.addPage();

    doc.setFontSize(16);
    doc.text("Uploaded Documents", 20, 20);

    doc.setFontSize(12);

    doc.text(
      `Aadhaar Card : ${candidate.aadhaar ? "Uploaded" : "Not Uploaded"}`,
      20,
      35
    );

    doc.text(
      `PAN Card : ${candidate.pan ? "Uploaded" : "Not Uploaded"}`,
      20,
      45
    );

    doc.text(
      `Degree Certificate : ${
        candidate.degreeCertificate ? "Uploaded" : "Not Uploaded"
      }`,
      20,
      55
    );

    doc.text(
      `Resume : ${candidate.resume ? "Uploaded" : "Not Uploaded"}`,
      20,
      65
    );

    doc.text(
      `Experience Letter : ${
        candidate.experienceLetter ? "Uploaded" : "Not Uploaded"
      }`,
      20,
      75
    );

    doc.setFontSize(16);
    doc.text("Verification Details", 20, 100);

    doc.setFontSize(12);

    doc.text(`Status : ${review.bgvStatus}`, 20, 115);
    doc.text(`Remarks : ${review.remarks}`, 20, 125);

    doc.text(
      `Generated On : ${new Date().toLocaleDateString()}`,
      20,
      145
    );

    doc.save(`BGV_Report_${candidate.candidateId}.pdf`);
  };

  // ================= Navigation =================

  const goHome = () => {
    navigate("/dashboard");
  };

  const goCandidate = () => {
    navigate("/candidate");
  };

  const goStatus = () => {
    navigate("/status", {
      state: {
        candidateId: candidate.candidateId,
      },
    });
  };

  if (!candidate) {
    return <h2>Loading Candidate Details...</h2>;
  }

  return (
    <div className="review-container">
      <div className="review-card">
        <h1>HR Verification Review</h1>
        <p>Review the submitted candidate information.</p>

        <h2>Candidate Information</h2>

        <div className="review-details">
          <p><strong>Candidate ID :</strong> {candidate.candidateId}</p>
          <p><strong>Name :</strong> {candidate.fullName}</p>
          <p><strong>Email :</strong> {candidate.email}</p>
          <p><strong>Phone :</strong> {candidate.phone}</p>
          <p><strong>Date of Birth :</strong> {candidate.dob}</p>
          <p><strong>Gender :</strong> {candidate.gender}</p>
          <p><strong>Address :</strong> {candidate.address}</p>
          <p><strong>Qualification :</strong> {candidate.education}</p>
          <p><strong>College :</strong> {candidate.college}</p>
          <p><strong>Year of Passing :</strong> {candidate.yearOfPassing}</p>
          <p><strong>Company :</strong> {candidate.company}</p>
          <p><strong>Designation :</strong> {candidate.designation}</p>
          <p><strong>Experience :</strong> {candidate.experience}</p>
        </div>

        <hr />

        <h2>Uploaded Documents</h2>

        <table className="document-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Aadhaar Card</td>
              <td>{candidate.aadhaar ? "Uploaded" : "Not Uploaded"}</td>
              <td>
                {candidate.aadhaar && (
                  <a
                    href={`https://bgv-portal.onrender.com/uploads/${candidate.aadhaar}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <button>View</button>
                  </a>
                )}
              </td>
            </tr>

            <tr>
              <td>PAN Card</td>
              <td>{candidate.pan ? "Uploaded" : "Not Uploaded"}</td>
              <td>
                {candidate.pan && (
                  <a
                    href={`https://bgv-portal.onrender.com/uploads/${candidate.pan}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <button>View</button>
                  </a>
                )}
              </td>
            </tr>

            <tr>
              <td>Degree Certificate</td>
              <td>
                {candidate.degreeCertificate
                  ? "Uploaded"
                  : "Not Uploaded"}
              </td>
              <td>
                {candidate.degreeCertificate && (
                  <a
                    href={`https://bgv-portal.onrender.com/uploads/${candidate.degreeCertificate}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <button>View</button>
                  </a>
                )}
              </td>
            </tr>

            <tr>
              <td>Resume</td>
              <td>{candidate.resume ? "Uploaded" : "Not Uploaded"}</td>
              <td>
                {candidate.resume && (
                  <a
                    href={`https://bgv-portal.onrender.com/uploads/${candidate.resume}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <button>View</button>
                  </a>
                )}
              </td>
            </tr>

            <tr>
              <td>Experience Letter</td>
              <td>
                {candidate.experienceLetter
                  ? "Uploaded"
                  : "Not Uploaded"}
              </td>
              <td>
                {candidate.experienceLetter && (
                  <a
                    href={`https://bgv-portal.onrender.com/uploads/${candidate.experienceLetter}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <button>View</button>
                  </a>
                )}
              </td>
            </tr>
          </tbody>
        </table>

        <hr />

        <h2>Verification Status</h2>

        <select
          className="status-select"
          name="bgvStatus"
          value={review.bgvStatus}
          onChange={handleChange}
        >
          <option value="Pending">Pending</option>
          <option value="Under Review">Under Review</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>

        <h2>Remarks</h2>

        <textarea
          rows="5"
          name="remarks"
          value={review.remarks}
          onChange={handleChange}
          placeholder="Enter remarks for the candidate..."
        ></textarea>

        <div className="review-buttons">
          <button onClick={submitReview}>
            Submit Review
          </button>

          <button onClick={downloadPDF}>
            📄 Download PDF
          </button>

          <button onClick={goHome}>
            Home
          </button>

          <button onClick={goCandidate}>
            Other Candidates
          </button>

          <button onClick={goStatus}>
            View Status
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hr;