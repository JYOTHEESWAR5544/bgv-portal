import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function Verification() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    candidateId: "",
    fullName: "",
    email: "",
    phone: "",
    designation: "",
    company: "",
    joiningDate: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return; // block double-click / double-submit while request is in flight
    setSubmitting(true);

    try {
      await axios.post(
  "https://bgv-portal.onrender.com/api/candidates/add",
  formData
);

      // ✅ Replaced alert with success toast
      toast.success("Candidate Added Successfully");
      navigate("/details");
    } catch (err) {
      console.error("Create Verification Error:", err);

      // ❌ Replaced alerts with error toasts
      if (err.response) {
        toast.error(
          err.response.data.message ||
            (typeof err.response.data === "string" 
              ? err.response.data 
              : "Failed to add candidate")
        );
      } else {
        toast.error(err.message || "Network Error");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="verification-container">
      <div className="verification-card">
        <h1>Create Background Verification</h1>

        <p>
          Fill candidate details to initiate the verification process.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="verification-form-group">
            <label>Candidate ID</label>

            <input
              type="text"
              name="candidateId"
              placeholder="Candidate ID"
              value={formData.candidateId}
              onChange={handleChange}
            />
          </div>

          <div className="verification-form-group">
            <label>Candidate Name</label>

            <input
              type="text"
              name="fullName"
              placeholder="Enter Candidate Name"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="verification-form-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="verification-form-group">
            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              placeholder="Enter Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="verification-form-group">
            <label>Job Position</label>

            <input
              type="text"
              name="designation"
              placeholder="Frontend Developer"
              value={formData.designation}
              onChange={handleChange}
            />
          </div>

          <div className="verification-form-group">
            <label>Company Name</label>

            <input
              type="text"
              name="company"
              placeholder="ABC Technologies Pvt Ltd"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="verification-form-group">
            <label>Joining Date</label>

            <input
              type="date"
              name="joiningDate"
              value={formData.joiningDate}
              onChange={handleChange}
            />
          </div>

          <h3>Documents Required</h3>

          <div className="verification-checkbox-group">
            <label>
              <input type="checkbox" />
              Aadhaar Card
            </label>

            <label>
              <input type="checkbox" />
              PAN Card
            </label>

            <label>
              <input type="checkbox" />
              Degree Certificate
            </label>

            <label>
              <input type="checkbox" />
              Resume
            </label>

            <label>
              <input type="checkbox" />
              Experience Letter
            </label>
          </div>

          <div className="verification-button-group">
            <button
              type="button"
              className="verification-cancel-btn"
              onClick={() => navigate("/details")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="verification-submit-btn"
              disabled={submitting}
            >
              {submitting ? "Sending..." : "Send Verification Request"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Verification;