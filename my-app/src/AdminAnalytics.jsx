import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminAnalytics() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalHR: 0,
    totalCandidates: 0,
    totalProjects: 0,
    approved: 0,
    pending: 0,
    rejected: 0,
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await axios.get(
        "https://bgv-portal.onrender.com/api/admin/dashboard"
      );

      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const completion =
    stats.totalCandidates === 0
      ? 0
      : Math.round(
          (stats.approved / stats.totalCandidates) * 100
        );

  const logout = () => {
    localStorage.removeItem("role");
    navigate("/admin-login");
  };

  return (
    <div className="admin-dashboard">

      <div className="admin-header">
        <div>
          <h1>Background Verification Management System</h1>
          <p>Admin Analytics Dashboard</p>
        </div>
      </div>

      <div className="admin-layout">

        <div className="admin-sidebar">

          <h2>ADMIN</h2>

          <button onClick={() => navigate("/admin-dashboard")}>
            🏠 Dashboard
          </button>

          <button onClick={() => navigate("/hr-management")}>
            👨‍💼 HR Management
          </button>

          <button onClick={() => navigate("/dashboard")}>
            👥 Candidates
          </button>

          <button onClick={() => navigate("/project-space")}>
            🏢 Project Space
          </button>

          <button className="active-sidebar">
            📊 Analytics
          </button>

          <button
            className="sidebar-logout"
            onClick={logout}
          >
            🚪 Logout
          </button>

        </div>

        <div className="admin-content">

          <h2>System Analytics</h2>

          <div className="admin-cards">

            <div className="admin-card">
              <h2>👨‍💼</h2>
              <h3>Total HRs</h3>
              <p>{stats.totalHR}</p>
            </div>

            <div className="admin-card">
              <h2>👥</h2>
              <h3>Total Candidates</h3>
              <p>{stats.totalCandidates}</p>
            </div>

            <div className="admin-card">
              <h2>🏢</h2>
              <h3>Total Projects</h3>
              <p>{stats.totalProjects}</p>
            </div>

            <div className="admin-card">
              <h2>✅</h2>
              <h3>Approved</h3>
              <p>{stats.approved}</p>
            </div>

            <div className="admin-card">
              <h2>⏳</h2>
              <h3>Pending</h3>
              <p>{stats.pending}</p>
            </div>

            <div className="admin-card">
              <h2>❌</h2>
              <h3>Rejected</h3>
              <p>{stats.rejected}</p>
            </div>

          </div>

          <br />

          <h2>Overall BGV Completion</h2>

          <div
            style={{
              width: "100%",
              background: "#ddd",
              borderRadius: "10px",
              overflow: "hidden",
              height: "30px",
            }}
          >
            <div
              style={{
                width: `${completion}%`,
                background: "#28a745",
                color: "#fff",
                height: "100%",
                textAlign: "center",
                lineHeight: "30px",
                fontWeight: "bold",
              }}
            >
              {completion}%
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminAnalytics;