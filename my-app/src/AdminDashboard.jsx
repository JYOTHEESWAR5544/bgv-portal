import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalHR: 0,
    totalCandidates: 0,
    totalProjects: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(
        "https://bgv-portal.onrender.com/api/admin/dashboard"
      );

      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("role");
    navigate("/admin-login");
  };

  return (
    <div className="admin-dashboard">

      {/* Header */}
      <div className="admin-header">
        <div>
          <h1>Background Verification Management System</h1>
          <p>Administrator Dashboard</p>
        </div>
      </div>

      <div className="admin-layout">

        {/* Sidebar */}

        <div className="admin-sidebar">

          <h2>ADMIN</h2>

          <button onClick={() => navigate("/hr-management")}>
            👨‍💼 HR Management
          </button>

          <button onClick={() => navigate("/dashboard")}>
            👥 Candidates
          </button>

          <button onClick={() => navigate("/project-space")}>
            🏢 Project Space
          </button>

          <button onClick={() => navigate("/admin-analytics")}>
            📊 Analytics
          </button>

          <button
            className="sidebar-logout"
            onClick={logout}
          >
            🚪 Logout
          </button>

        </div>

        {/* Main Content */}

        <div className="admin-content">

          <div className="cards-container">

            <div className="admin-cards">

              <div
                className="admin-card"
                onClick={() => navigate("/hr-management")}
              >
                <h2>👨‍💼</h2>
                <h3>Total HR</h3>
                <p>{stats.totalHR}</p>
              </div>

              <div
                className="admin-card"
                onClick={() => navigate("/dashboard")}
              >
                <h2>👥</h2>
                <h3>Total Candidates</h3>
                <p>{stats.totalCandidates}</p>
              </div>

              <div
                className="admin-card"
                onClick={() => navigate("/project-space")}
              >
                <h2>🏢</h2>
                <h3>Total Projects</h3>
                <p>{stats.totalProjects}</p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;