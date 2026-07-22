import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();

  const [candidates, setCandidates] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const res = await axios.get("https://bgv-portal.onrender.com/api/candidates");
      setCandidates(res.data.data);
    } catch (error) {
      console.error("Error fetching candidates:", error);
    }
  };

  const approvedCount = candidates.filter(
    (candidate) => candidate.bgvStatus === "Approved"
  ).length;

  const pendingCount = candidates.filter(
    (candidate) => candidate.bgvStatus === "Pending"
  ).length;

  const goToDetails = () => {
    navigate("/details");
  };

  const goToVerification = () => {
    navigate("/verification");
  };

  const goToAnalytics = () => {
    navigate("/analytics");
  };

  const goProjectSpace = () => {
    navigate("/project-space");
  };

  const goToLogout = () => {
    navigate("/");
  };

  const viewCandidate = (candidateId) => {
    navigate(`/hr/${candidateId}`);
  };

  const filteredCandidates = candidates.filter((candidate) => {
    const search = searchTerm.toLowerCase();

    return (
      candidate.candidateId?.toLowerCase().includes(search) ||
      candidate.fullName?.toLowerCase().includes(search) ||
      candidate.email?.toLowerCase().includes(search) ||
      candidate.company?.toLowerCase().includes(search)
    );
  });

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>BGV Portal</h2>

        <ul>
          <li>🏠 Dashboard</li>
          <li onClick={goToDetails}>👥 Candidates</li>
          <li onClick={goToVerification}>📋 Verification</li>
          <li onClick={goToAnalytics}>📊 Analytics</li>
          <li onClick={goProjectSpace}>🏢 Project Space</li>
          <li onClick={goToLogout}>🚪 Logout</li>
        </ul>
      </div>

      <div className="main">
        <div className="navbar">
          <h2>Dashboard</h2>

          <div className="navbar-right">
            <div className="profile">Welcome HR</div>
          </div>
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="🔍 Search by Candidate ID, Name, Email or Company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="cards">
          <div className="card">
            <h3>{candidates.length}</h3>
            <p>Total Candidates</p>
          </div>

          <div className="card">
            <h3>{approvedCount}</h3>
            <p>Completed</p>
          </div>

          <div className="card">
            <h3>{pendingCount}</h3>
            <p>Pending</p>
          </div>
        </div>

        <div className="table-section">
          <h2>Recent Candidates</h2>

          <table className="candidate-table">
            <thead>
              <tr>
                <th>Candidate ID</th>
                <th>Name</th>
                <th>Company</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCandidates.length > 0 ? (
                filteredCandidates.map((candidate) => (
                  <tr key={candidate._id}>
                    <td>{candidate.candidateId}</td>
                    <td>{candidate.fullName}</td>
                    <td>{candidate.company}</td>

                    <td>
                      <span
                        className={
                          candidate.bgvStatus === "Approved"
                            ? "status approved"
                            : candidate.bgvStatus === "Rejected"
                            ? "status rejected"
                            : "status pending"
                        }
                      >
                        {candidate.bgvStatus}
                      </span>
                    </td>

                    <td>
                      <button
                        onClick={() =>
                          viewCandidate(candidate.candidateId)
                        }
                      >
                        View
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
        </div>
      </div>
    </div>
  );
}

export default Dashboard;