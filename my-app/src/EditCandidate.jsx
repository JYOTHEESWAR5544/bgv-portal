import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const initialCandidate = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  designation: "",
};

function EditCandidate() {
  const { candidateId } = useParams();
  const navigate = useNavigate();

  const [candidate, setCandidate] = useState(initialCandidate);

  const fetchCandidate = useCallback(async () => {
    try {
      const res = await axios.get(
        `https://bgv-portal.onrender.com/api/candidates/${candidateId}`
      );

      const data = res.data.data;

      setCandidate({
        fullName: data.fullName || "",
        email: data.email || "",
        phone: data.phone || "",
        company: data.company || "",
        designation: data.designation || "",
      });
    } catch (error) {
      console.error("Fetch Candidate Error:", error);
      alert("Candidate Not Found");
    }
  }, [candidateId]);

  useEffect(() => {
    fetchCandidate();
  }, [fetchCandidate]);

  const handleChange = (e) => {
    setCandidate({
      ...candidate,
      [e.target.name]: e.target.value,
    });
  };

  const updateCandidate = async () => {
    try {
      const res = await axios.put(
        `https://bgv-portal.onrender.com/api/candidates/update/${candidateId}`,
        candidate
      );

      alert(res.data.message);
      navigate("/details");
    } catch (error) {
      console.error("Update Candidate Error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to update candidate."
      );
    }
  };

  return (
    <div className="edit-container">
      <div className="edit-card">
        <h1>Edit Candidate</h1>

        <div className="form-row">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={candidate.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={candidate.email}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={candidate.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Company</label>
            <input
              type="text"
              name="company"
              value={candidate.company}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Designation</label>
          <input
            type="text"
            name="designation"
            value={candidate.designation}
            onChange={handleChange}
          />
        </div>

        <div className="button-group">
          <button
            className="update-btn"
            onClick={updateCandidate}
          >
            Update Candidate
          </button>

          <button
            className="cancel-btn"
            onClick={() => navigate("/details")}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditCandidate;