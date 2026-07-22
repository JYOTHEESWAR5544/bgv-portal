import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Candidate() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    candidateId: "",
    fullName: "",
    email: "",
    phone: "",
    company: "",
    designation: "",
    dob: "",
    gender: "",
    address: "",
    education: "",
    college: "",
    yearOfPassing: "",
    experience: "",
  });

  const [files, setFiles] = useState({
    aadhaar: null,
    pan: null,
    degreeCertificate: null,
    resume: null,
    experienceLetter: null,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setFiles({
      ...files,
      [e.target.name]: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      Object.keys(files).forEach((key) => {
        if (files[key]) {
          data.append(key, files[key]);
        }
      });

      await axios.put(
        `https://bgv-portal.onrender.com/api/candidates/update/${formData.candidateId}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // ✅ Trigger success toast on successful submission
      toast.success("Verification details submitted successfully!");

      navigate("/status", {
        state: {
          candidateId: formData.candidateId,
        },
      });

      setFormData({
        candidateId: "",
        fullName: "",
        email: "",
        phone: "",
        company: "",
        designation: "",
        dob: "",
        gender: "",
        address: "",
        education: "",
        college: "",
        yearOfPassing: "",
        experience: "",
      });

      setFiles({
        aadhaar: null,
        pan: null,
        degreeCertificate: null,
        resume: null,
        experienceLetter: null,
      });

    } catch (err) {
      console.error(err);
      // ❌ Trigger error toast on error
      toast.error(err.response?.data?.message || "Server Error. Failed to submit.");
    }
  };

  return (
    <div className="candidate-container">
      <div className="candidate-card">

        <h1>Candidate Verification Portal</h1>
        <p>Please complete your background verification details.</p>

        <form onSubmit={handleSubmit}>

          <h2>Personal Details</h2>

          <div className="form-group">
            <label>Candidate ID</label>
            <input
              type="text"
              name="candidateId"
              placeholder="Candidate ID"
              value={formData.candidateId}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter Full Name"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter Mobile Number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <textarea
              rows="4"
              name="address"
              placeholder="Enter Address"
              value={formData.address}
              onChange={handleChange}
            ></textarea>
          </div>

          <hr />

          <h2>Education Details</h2>

          <div className="form-group">
            <label>Highest Qualification</label>
            <input
              type="text"
              name="education"
              placeholder="Degree"
              value={formData.education}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>College / University</label>
            <input
              type="text"
              name="college"
              placeholder="College Name"
              value={formData.college}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Year of Passing</label>
            <input
              type="number"
              name="yearOfPassing"
              placeholder="2026"
              value={formData.yearOfPassing}
              onChange={handleChange}
            />
          </div>

          <hr />

          <h2>Employment Details</h2>

          <div className="form-group">
            <label>Previous Company</label>
            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Designation</label>
            <input
              type="text"
              name="designation"
              placeholder="Frontend Developer"
              value={formData.designation}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Experience</label>
            <input
              type="text"
              name="experience"
              placeholder="2 Years"
              value={formData.experience}
              onChange={handleChange}
            />
          </div>

          <hr />

          <h2>Upload Documents</h2>

          <div className="form-group">
            <label>Aadhaar Card</label>
            <input
              type="file"
              name="aadhaar"
              onChange={handleFileChange}
            />
          </div>

          <div className="form-group">
            <label>PAN Card</label>
            <input
              type="file"
              name="pan"
              onChange={handleFileChange}
            />
          </div>

          <div className="form-group">
            <label>Degree Certificate</label>
            <input
              type="file"
              name="degreeCertificate"
              onChange={handleFileChange}
            />
          </div>

          <div className="form-group">
            <label>Resume</label>
            <input
              type="file"
              name="resume"
              onChange={handleFileChange}
            />
          </div>

          <div className="form-group">
            <label>Experience Letter</label>
            <input
              type="file"
              name="experienceLetter"
              onChange={handleFileChange}
            />
          </div>

          <div className="checkbox-area">
            <input type="checkbox" required />
            <span>
              I confirm that the above information is true and correct.
            </span>
          </div>

          <button
            type="submit"
            className="submit-btn"
          >
            Submit Verification
          </button>

        </form>

      </div>
    </div>
  );
}

export default Candidate;