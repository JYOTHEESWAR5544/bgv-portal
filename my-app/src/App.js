import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Login";
import Dashboard from "./Dashboard";
import Verification from "./Verification";
import Candidate from "./Candidate";
import Hr from "./Hr";
import CandidateLogin from "./CandidateLogin";
import Status from "./Status";
import Navbars from "./Navbars";
import Details from "./Details";
import CandidateStatus from "./CandidateStatus";
import EditCandidate from "./EditCandidate";
import Analytics from "./Analytics";
import ProjectSpace from "./ProjectSpace";
import AdminAnalytics from "./AdminAnalytics";
import AdminDashboard from "./AdminDashboard";
import HRManagement from "./HRManagement";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/admin-login" element={<Login />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Verification */}
        <Route path="/verification" element={<Verification />} />
        <Route
          path="/verification/:candidateId"
          element={<Verification />}
        />

        {/* Candidate */}
        <Route path="/candidate" element={<Candidate />} />
        <Route path="/candidate-login" element={<CandidateLogin />} />
        <Route path="/candidate-status" element={<CandidateStatus />} />

        {/* Candidate Edit */}
        <Route
          path="/edit/:candidateId"
          element={<EditCandidate />}
        />

        {/* Candidate Details */}
        <Route path="/details" element={<Details />} />

        {/* HR Review */}
        <Route path="/hr/:candidateId" element={<Hr />} />

        {/* Status */}
        <Route path="/status" element={<Status />} />

        {/* Navbar */}
        <Route path="/navbar" element={<Navbars />} />

        {/* Analytics */}
        <Route path="/analytics" element={<Analytics />} />
        <Route
          path="/admin-analytics"
          element={<AdminAnalytics />}
        />

        {/* Project */}
        <Route
          path="/project-space"
          element={<ProjectSpace />}
        />

        {/* Admin */}
        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        {/* HR Management */}
        <Route
          path="/hr-management"
          element={<HRManagement />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;