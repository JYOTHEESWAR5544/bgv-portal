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
      toast.error("Please Enter Candidate ID");
      return;
    }

    try {
      const res = await axios.get(
        `https://bgv-portal.onrender.com/api/candidates/${id}`
      );

      setCandidate(res.data.data);
      toast.success("Candidate details loaded successfully!");
    } catch (error) {
      console.error("Fetch Candidate Error:", error);
      toast.error("Candidate Not Found");
    }
  };

  const logout = () => {
    navigate("/");
  };

  return (
    <div className="status-container">
      <div className="status-card">
        <h1>Candidate Background Verification Portal</h1>

        <p>
          Enter your Candidate ID to check your latest Background Verification
          status.
        </p>

        <div className="form-group">
          <label>Enter Candidate ID</label>

          <input
            type="text"
            placeholder="Example: BGV001"
            value={candidateId}
            onChange={(e) => setCandidateId(e.target.value)}
          />
        </div>

        <button className="submit-btn" onClick={fetchCandidate}>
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
            className="dashboard-btn"
            onClick={() => {
              window.location.href =
                "mailto:connectors06@gmail.com?subject=BGV Support";
            }}
          >
            Contact HR
          </button>

          <button className="logout-btn" onClick={logout}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default CandidateStatus;