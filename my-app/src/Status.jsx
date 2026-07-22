import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function CandidateStatus() {
  const navigate = useNavigate();

  const [candidateId, setCandidateId] = useState("");
  const [candidate, setCandidate] = useState(null);

  const fetchCandidate = async () => {
    const id = candidateId.trim();

    if (!id) {
      // ❌ Changed alert to error toast
      toast.error("Please Enter Candidate ID");
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:5000/api/candidates/${id}`
      );

      setCandidate(res.data.data);
      // ✅ Added success toast on successful fetch
      toast.success("Candidate status loaded successfully!");
    } catch (error) {
      console.error("Fetch Candidate Error:", error);
      // ❌ Changed alert to error toast
      toast.error("Candidate Not Found");
    }
  };

  
  const logout = () => {
    navigate("/");
  };

  return (
    <div className="status-container">
      <div className="status-card">
        <h1>Background Verification Status</h1>
        <p>Check your verification status.</p>

        <div className="form-group">
          <label>Candidate ID</label>

          <input
            type="text"
            placeholder="Enter Candidate ID"
            value={candidateId}
            onChange={(e) => setCandidateId(e.target.value)}
          />
        </div>

        <button
          className="submit-btn"
          onClick={fetchCandidate}
        >
          Check Status
        </button>

        {candidate && (
          <>
            <hr />

            <div className="candidate-info">
              <h2>Candidate Information</h2>

              <p>
                <strong>Name :</strong> {candidate.fullName}
              </p>

              <p>
                <strong>Email :</strong> {candidate.email}
              </p>

              <p>
                <strong>Company :</strong> {candidate.company}
              </p>

              <p>
                <strong>Designation :</strong> {candidate.designation}
              </p>
            </div>

            <hr />

            <h2>Verification Status</h2>

            <table className="status-table">
              <thead>
                <tr>
                  <th>Verification</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Overall Status</td>
                  <td>
                    <strong>{candidate.bgvStatus}</strong>
                  </td>
                </tr>
              </tbody>
            </table>

            <h2>HR Remarks</h2>

            <textarea
              rows="5"
              readOnly
              value={candidate.remarks || "No Remarks"}
            />
          </>
        )}

        <div className="status-buttons">
         

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CandidateStatus;