import { useEffect, useState } from "react";
import axios from "axios";

function Analytics() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const res = await axios.get("https://bgv-portal.onrender.com/api/candidates");
      setCandidates(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const total = candidates.length;

  const approved = candidates.filter(
    (c) => c.bgvStatus === "Approved"
  ).length;

  const pending = candidates.filter(
    (c) => c.bgvStatus === "Pending"
  ).length;

  const rejected = candidates.filter(
    (c) => c.bgvStatus === "Rejected"
  ).length;

  const completion =
    total === 0 ? 0 : Math.round((approved / total) * 100);

  return (
    <div className="analytics">
      <h1>Project Analytics</h1>

      <div className="analytics-cards">

        <div className="analytics-card">
          <h2>{total}</h2>
          <p>Total Candidates</p>
        </div>

        <div className="analytics-card">
          <h2>{approved}</h2>
          <p>Approved</p>
        </div>

        <div className="analytics-card">
          <h2>{pending}</h2>
          <p>Pending</p>
        </div>

        <div className="analytics-card">
          <h2>{rejected}</h2>
          <p>Rejected</p>
        </div>

      </div>

      <h2>Completion</h2>

      <div className="progress-bar">

        <div
          className="progress-fill"
          style={{ width: `${completion}%` }}
        >
          {completion}%
        </div>

      </div>

      <h2>Recent Candidates</h2>

      <table className="analytics-table">

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Company</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {candidates.slice(0, 5).map((candidate) => (

            <tr key={candidate._id}>

              <td>{candidate.candidateId}</td>

              <td>{candidate.fullName}</td>

              <td>{candidate.company}</td>

              <td>{candidate.bgvStatus}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Analytics;