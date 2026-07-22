import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Details() {
  const navigate = useNavigate();

  const [candidates, setCandidates] = useState([]);

  const fetchCandidates = async () => {
    try {
      const res = await axios.get("https://bgv-portal.onrender.com/api/candidates");
      setCandidates(res.data.data);
    } catch (error) {
      console.error("Error fetching candidates:", error);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const createVerification = () => {
    navigate("/verification");
  };

  const viewCandidate = (candidateId) => {
    navigate(`/hr/${candidateId}`);
  };

  const editCandidate = (candidateId) => {
    navigate(`/edit/${candidateId}`);
  };

  const deleteCandidate = async (candidateId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this candidate?"
    );

    if (!confirmDelete) return;

    try {
      const res = await axios.delete(
        `https://bgv-portal.onrender.com/api/candidates/delete/${candidateId}`
      );

      alert(res.data.message);
      fetchCandidates();
    } catch (error) {
      console.error("Delete Candidate Error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to delete candidate."
      );
    }
  };

  return (
    <div className="details-container">
      <div className="details-header">
        <h1>Candidate Details</h1>

        <button
          className="add-btn"
          onClick={createVerification}
        >
          + Create Verification
        </button>
      </div>

      <table className="details-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Candidate Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {candidates.length > 0 ? (
            candidates.map((candidate) => (
              <tr key={candidate._id}>
                <td>{candidate.candidateId}</td>

                <td>{candidate.fullName}</td>

                <td>{candidate.email}</td>

                <td>
                  <span
                    className={`status ${candidate.bgvStatus
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {candidate.bgvStatus}
                  </span>
                </td>

                <td>
                  <button
                    className="view-btn"
                    onClick={() =>
                      viewCandidate(candidate.candidateId)
                    }
                  >
                    View
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() =>
                      editCandidate(candidate.candidateId)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteCandidate(candidate.candidateId)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No Candidates Found</td>
            </tr>
          )}
        </tbody>
      </table>

      <button
        className="dashboard-btn"
        onClick={() => navigate("/dashboard")}
      >
        ← Back to Dashboard
      </button>
    </div>
  );
}

export default Details;